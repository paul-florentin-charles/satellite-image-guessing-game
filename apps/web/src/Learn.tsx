import {
  type Coordinates,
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
import { formatDistance, formatNumber, t } from './language.ts'
import { PlaceName } from './PlaceName.tsx'
import { placeImageUrl } from './places.ts'
import { RichText } from './RichText.tsx'
import { playSound } from './sounds.ts'
import { Toggles } from './Toggles.tsx'

/** Close enough to say that the player knows where it is. */
const KNOWN_METERS = 100_000

const isKnown = (distanceMeters: number) => distanceMeters <= KNOWN_METERS

const describeDistance = (distanceMeters: number) =>
  distanceMeters === 0 ? t.onIt : t.away(formatDistance(distanceMeters))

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
      <h1>{t.learn.known(lesson.length - missed.length, lesson.length)}</h1>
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
          {t.menu}
        </button>
        {missed.length > 0 && (
          <button
            type="button"
            onClick={() => {
              setLesson(missed)
              setStage('tour')
            }}
          >
            {t.learn.learnMissed(missed.length)}
          </button>
        )}
        {onMore && (
          <button
            type="button"
            className="primary"
            onClick={onMore}
            disabled={loading}
          >
            {loading ? t.loading : t.learn.more}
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
        {t.menu}
      </button>
      <ConfirmDialog
        ref={dialog}
        title={t.learn.leave}
        cancel={t.learn.keepLearning}
        confirm={t.learn.leaveNow}
        onConfirm={onLeave}
      >
        {t.learn.leaveHelp}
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
    fetchPreview(next).catch(() => {})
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
          {t.learn.place(index + 1, places.length)}
          <small className="played-options">{t.learn.learning}</small>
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
            {t.recenter}
          </button>
          <div className="actions">
            {!next && (
              <button type="button" onClick={onExit}>
                {t.learn.backToMenu}
              </button>
            )}
            {index > 0 && (
              <button type="button" onClick={() => goTo(index - 1)}>
                {t.back}
              </button>
            )}
            <button
              type="button"
              className="primary"
              onClick={next ? () => goTo(index + 1) : onQuiz}
            >
              {next ? t.learn.nextPlace : t.learn.test}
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
    fetchPreview(place).then(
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
          alt={t.learn.imageAlt(place.name)}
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
          {t.categories[place.category]} ·{' '}
          {t.learn.imageWidth(formatNumber(place.widthKm))}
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
            <small className="lesson-credit">{t.learn.fromWikipedia}</small>
          </div>
        ) : failed ? (
          <p>{t.learn.noArticle}</p>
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
          {t.learn.question(asked + 1, places.length)}
          <small className="played-options">{t.learn.learning}</small>
        </div>
        <h2 className="prompt">
          <RichText>{t.learn.whereWas(place.name)}</RichText>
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
              t.learn.clickMap
            )}
          </div>
          <button
            type="button"
            className="primary"
            disabled={!guess}
            onClick={answer ? goOn : check}
          >
            {!answer
              ? t.learn.check
              : isLast
                ? t.learn.seeResult
                : t.learn.nextQuestion}
          </button>
        </footer>
      </section>
    </main>
  )
}
