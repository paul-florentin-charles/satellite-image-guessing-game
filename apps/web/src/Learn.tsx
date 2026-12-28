import {
  type Coordinates,
  formatDistance,
  nearestInShape,
  type RevealedPlace,
} from '@game/core'
import { useEffect, useRef, useState } from 'react'
import { fetchPreview, type Preview } from './api.ts'
import { CategoryIcon } from './CategoryIcon.tsx'
import { ConfirmDialog } from './ConfirmDialog.tsx'
import { GuessMap } from './GuessMap.tsx'
import { ShortImageryCredit } from './ImageryCredit.tsx'
import { Loading } from './Loading.tsx'
import { CATEGORY_LABELS } from './labels.ts'
import { PlaceName } from './PlaceName.tsx'
import { placeImageUrl } from './places.ts'
import { playSound } from './sounds.ts'
import { Toggles } from './Toggles.tsx'

/** Close enough to say that the player knows where it is. */
const KNOWN_METERS = 100_000

const isKnown = (distanceMeters: number) => distanceMeters <= KNOWN_METERS

const describeDistance = (distanceMeters: number) =>
  distanceMeters === 0
    ? 'Right on it!'
    : `${formatDistance(distanceMeters)} away`

interface Props {
  places: RevealedPlace[]
  /** Undefined when there are no others to show, as after a game. */
  onMore: (() => void) | undefined
  loading: boolean
  onExit: () => void
}

/** Flies to each place and tells about it, then asks where they were. */
export function Learn({ places, onMore, loading, onExit }: Props) {
  /** Fewer when learning again those that were not known. */
  const [lesson, setLesson] = useState(places)
  const [stage, setStage] = useState<'tour' | 'quiz' | 'recap'>('tour')
  const [distances, setDistances] = useState<number[]>([])

  if (stage === 'tour') {
    return (
      <Tour
        places={lesson}
        onQuiz={() => {
          setDistances([])
          setStage('quiz')
        }}
        onExit={onExit}
      />
    )
  }
  if (stage === 'quiz') {
    return (
      <Quiz
        places={lesson}
        onDone={(all) => {
          playSound('finish')
          setDistances(all)
          setStage('recap')
        }}
        onExit={onExit}
      />
    )
  }

  const missed = lesson.filter((_, i) => !isKnown(distances[i] ?? Infinity))
  return (
    <main className="menu">
      <Toggles />
      <h1>
        You know {lesson.length - missed.length} of {lesson.length} places
      </h1>
      <table>
        <tbody>
          {lesson.map((place, i) => (
            <tr key={place.id}>
              <td>
                <div className="with-icon">
                  <img
                    className="thumbnail"
                    src={placeImageUrl(place.id, 'thumbnail')}
                    width={72}
                    height={72}
                    alt=""
                  />
                  <span>
                    <PlaceName answer={place} />
                  </span>
                </div>
              </td>
              <td>{describeDistance(distances[i] ?? Infinity)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <ShortImageryCredit />
      <div className="actions page-actions">
        <button type="button" onClick={onExit}>
          Menu
        </button>
        {missed.length > 0 && (
          <button
            type="button"
            onClick={() => {
              setLesson(missed)
              setStage('tour')
            }}
          >
            {missed.length === 1
              ? 'Learn the missed one again'
              : `Learn the ${missed.length} missed ones again`}
          </button>
        )}
        {onMore && (
          <button
            type="button"
            className="primary"
            onClick={onMore}
            disabled={loading}
          >
            {loading ? 'Loading…' : 'Learn more places'}
          </button>
        )}
      </div>
    </main>
  )
}

/** Asks first: a lesson cannot be opened again where it was left. */
function LeaveButton({ onLeave }: { onLeave: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <>
      <button type="button" onClick={() => dialog.current?.showModal()}>
        Menu
      </button>
      <ConfirmDialog
        ref={dialog}
        title="Leave this lesson?"
        cancel="Keep learning"
        confirm="Leave lesson"
        onConfirm={onLeave}
      >
        You cannot come back to where you are in it.
      </ConfirmDialog>
    </>
  )
}

interface TourProps {
  places: RevealedPlace[]
  onQuiz: () => void
  onExit: () => void
}

function Tour({ places, onQuiz, onExit }: TourProps) {
  const [index, setIndex] = useState(0)
  const [recentered, setRecentered] = useState(0)
  const place = places[index] as RevealedPlace
  const next = places[index + 1]

  useEffect(() => {
    // So that the next one is there at once.
    if (!next) return
    new Image().src = placeImageUrl(next.id, 'full')
    fetchPreview(next.article).catch(() => {})
  }, [next])

  function goTo(other: number) {
    playSound('click')
    setIndex(other)
  }

  return (
    <main className="game learn">
      <header>
        <LeaveButton onLeave={onExit} />
        <div>
          Place {index + 1} / {places.length}
          <small className="played-options">Learning</small>
        </div>
        <Toggles />
      </header>
      <Article key={place.id} place={place} />
      <section className="guess">
        <GuessMap
          round={0}
          satelliteAllowed
          thumbnailShown={false}
          guess={undefined}
          answer={place}
          answerLabel={place.name.replace(/,.*/, '')}
          shape={place.shape}
          widthKm={place.widthKm}
          namesAllowed
          onGuess={undefined}
          globe
          recentered={recentered}
        />
        <footer>
          <button type="button" onClick={() => setRecentered(recentered + 1)}>
            Recenter
          </button>
          <div className="actions">
            {!next && (
              <button type="button" onClick={onExit}>
                Back to menu
              </button>
            )}
            {index > 0 && (
              <button type="button" onClick={() => goTo(index - 1)}>
                Back
              </button>
            )}
            <button
              type="button"
              className="primary"
              onClick={next ? () => goTo(index + 1) : onQuiz}
            >
              {next ? 'Next place' : 'Test yourself'}
            </button>
          </div>
        </footer>
      </section>
    </main>
  )
}

/** What the place looks like, and what Wikipedia says about it. */
function Article({ place }: { place: RevealedPlace }) {
  const [preview, setPreview] = useState<Preview>()
  const [failed, setFailed] = useState(false)
  const [imageShown, setImageShown] = useState(false)

  useEffect(() => {
    let current = true
    fetchPreview(place.article).then(
      (loaded) => current && setPreview(loaded),
      () => current && setFailed(true),
    )
    return () => {
      current = false
    }
  }, [place])

  return (
    <article className="lesson">
      <div className="lesson-image">
        <img
          className="zoom-in"
          src={placeImageUrl(place.id, 'full')}
          alt={`Satellite view of ${place.name}`}
          onLoad={() => setImageShown(true)}
          onError={() => setImageShown(true)}
        />
        {!imageShown && <Loading over="parent" />}
        <ShortImageryCredit />
      </div>
      <div className="lesson-text">
        <h2>
          <PlaceName answer={place} />
        </h2>
        <p className="lesson-facts">
          <CategoryIcon name={place.category} />
          {CATEGORY_LABELS[place.category]} · image{' '}
          {place.widthKm.toLocaleString('en')} km wide
        </p>
        {preview ? (
          <div className="appear">
            {preview.description && (
              <p>
                <strong>{preview.description}</strong>
              </p>
            )}
            <p>{preview.text}</p>
            {preview.imageUrl && (
              <img className="lesson-photo" src={preview.imageUrl} alt="" />
            )}
            <small className="lesson-credit">
              From Wikipedia, CC BY-SA 4.0
            </small>
          </div>
        ) : failed ? (
          <p>Could not load the text from Wikipedia.</p>
        ) : (
          <Loading />
        )}
      </div>
    </article>
  )
}

interface QuizProps {
  places: RevealedPlace[]
  /** With the distance to each place, in the order given. */
  onDone: (distances: number[]) => void
  onExit: () => void
}

interface QuizAnswer {
  distanceMeters: number
  nearest: Coordinates
}

/** Finds the places again on a map without names. Nothing is saved. */
function Quiz({ places, onDone, onExit }: QuizProps) {
  const [answers, setAnswers] = useState<QuizAnswer[]>([])
  const [asked, setAsked] = useState(0)
  const [guess, setGuess] = useState<Coordinates>()
  const place = places[asked] as RevealedPlace
  const answer = answers[asked]
  const isLast = asked === places.length - 1

  function check() {
    if (!guess) return
    const shape = place.shape ?? {
      type: 'line' as const,
      lines: [[[place.lon, place.lat] as [number, number]]],
      marginKm: 0,
    }
    const found = nearestInShape(guess, shape)
    playSound(
      found.distanceMeters === 0
        ? 'bullseye'
        : isKnown(found.distanceMeters)
          ? 'near'
          : 'far',
    )
    setAnswers([...answers, found])
  }

  function goOn() {
    if (isLast) {
      onDone(answers.map((a) => a.distanceMeters))
      return
    }
    playSound('click')
    setGuess(undefined)
    setAsked(asked + 1)
  }

  return (
    <main className="game find">
      <header>
        <LeaveButton onLeave={onExit} />
        <div>
          Question {asked + 1} / {places.length}
          <small className="played-options">Learning</small>
        </div>
        <h2 className="prompt">
          Where was <strong>{place.name}</strong>?
        </h2>
        <span className="total" />
        <Toggles />
      </header>
      <section className="guess">
        <GuessMap
          round={asked}
          satelliteAllowed
          thumbnailShown={false}
          guess={guess}
          answer={answer?.nearest}
          shape={answer && place.shape}
          widthKm={place.widthKm}
          namesAllowed={answer !== undefined}
          onGuess={answer ? undefined : setGuess}
        />
        <footer>
          <div role="status">
            {answer ? (
              <strong>{describeDistance(answer.distanceMeters)}</strong>
            ) : (
              'Click the map where you think it was'
            )}
          </div>
          <button
            type="button"
            className="primary"
            disabled={!guess}
            onClick={answer ? goOn : check}
          >
            {!answer ? 'Check' : isLast ? 'See how I did' : 'Next question'}
          </button>
        </footer>
      </section>
    </main>
  )
}
