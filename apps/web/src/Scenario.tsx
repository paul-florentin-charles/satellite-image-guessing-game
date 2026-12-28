import {
  ATTEMPTS_PER_STOP,
  type Coordinates,
  FOUND_METERS,
  nearestInShape,
  type Scenario as ScenarioData,
  type ScenarioStop,
  shortestPath,
} from '@game/core'
import { useEffect, useMemo, useRef, useState } from 'react'
import { GuessMap } from './GuessMap.tsx'
import { ShortImageryCredit } from './ImageryCredit.tsx'
import { LeaveButton } from './LeaveButton.tsx'
import { Loading } from './Loading.tsx'
import { formatDistance, language, t } from './language.ts'
import { PlaceName } from './PlaceName.tsx'
import { placeImageUrl } from './places.ts'
import { RichText } from './RichText.tsx'
import { playSound } from './sounds.ts'
import { Toggles } from './Toggles.tsx'

interface Props {
  scenario: ScenarioData
  onExit: () => void
}

interface Answer {
  /** Undefined when the place had to be shown. */
  foundAt: number | undefined
  nearest: Coordinates
  distanceMeters: number
}

/** Short enough to look smooth while it is drawn. */
const LEG_SEGMENTS = 12

/** The way to a stop, around the land in between. */
function legTo(stop: ScenarioStop, previous: ScenarioStop | undefined) {
  if (!previous) return [stop]
  const points = [
    previous,
    ...stop.route.map(([lon, lat]) => ({ lat, lon })),
    stop,
  ]
  return points
    .slice(1)
    .flatMap((point, i) =>
      shortestPath(points[i] as Coordinates, point, LEG_SEGMENTS),
    )
}

const articleOf = ({ id, name, article }: ScenarioStop) => ({
  id,
  name,
  article,
  articleLanguage: 'en' as const,
})

/** Tells a story from place to place. The player finds each on the map. */
export function Scenario({ scenario, onExit }: Props) {
  const { stops, view } = scenario
  const [stage, setStage] = useState<'intro' | 'stops' | 'ending'>('intro')
  const [answers, setAnswers] = useState<Answer[]>([])
  const [index, setIndex] = useState(0)
  const [guess, setGuess] = useState<Coordinates>()
  /** Distances of the wrong guesses at this stop. */
  const [misses, setMisses] = useState<number[]>([])
  const [recentered, setRecentered] = useState(0)
  const article = useRef<HTMLElement>(null)

  const stop = stops[index] as ScenarioStop
  const answer = answers[index]
  const next = stops[index + 1]
  const guessing = stage === 'stops' && !answer

  const route = useMemo(
    () =>
      stops
        .slice(0, answers.length)
        .flatMap((reached, i) => legTo(reached, stops[i - 1])),
    [stops, answers.length],
  )
  /** The current one has its own pin. */
  const visited = useMemo(
    () => stops.slice(0, stage === 'ending' ? stops.length : index),
    [stops, stage, index],
  )

  useEffect(() => {
    // So that the next one is there at once.
    const image = stage === 'intro' ? stops[0] : next
    if (image) new Image().src = placeImageUrl(image.id, 'full')
  }, [stage, stops, next])

  // biome-ignore lint/correctness/useExhaustiveDependencies: new text is read from its start
  useEffect(() => {
    if (article.current) article.current.scrollTop = 0
  }, [stage, index, answer])

  function check() {
    if (!guess) return
    const { nearest, distanceMeters } = nearestInShape(guess, stop.shape)
    const found = distanceMeters <= FOUND_METERS
    playSound(distanceMeters === 0 ? 'bullseye' : found ? 'near' : 'far')
    if (!found && misses.length + 1 < ATTEMPTS_PER_STOP) {
      setMisses([...misses, distanceMeters])
      setGuess(undefined)
      return
    }
    const foundAt = found ? misses.length : undefined
    setAnswers([...answers, { foundAt, nearest, distanceMeters }])
  }

  function goOn() {
    if (!next) {
      playSound('finish')
      setStage('ending')
    } else {
      playSound('click')
      setIndex(index + 1)
    }
    setGuess(undefined)
    setMisses([])
  }

  const lastMiss = misses.at(-1)
  const foundCount = answers.filter((a) => a.foundAt !== undefined).length
  const describe = ({ foundAt }: Answer) =>
    foundAt === undefined
      ? t.scenario.shown
      : foundAt === 0
        ? t.scenario.firstTry
        : t.scenario.secondTry

  function text() {
    if (stage === 'intro') {
      return (
        <div className="lesson-text appear">
          <h2>{scenario.title}</h2>
          {scenario.language !== language && (
            <p className="scenario-note">{t.scenario.inEnglish}</p>
          )}
          <Paragraphs texts={scenario.intro} />
        </div>
      )
    }
    if (stage === 'ending') {
      return (
        <div className="lesson-text appear">
          <h2>{t.scenario.found(foundCount, stops.length)}</h2>
          <Paragraphs texts={scenario.ending} />
          <ol className="scenario-stops">
            {stops.map((s, i) => {
              const given = answers[i]
              return (
                <li key={s.id} className="scenario-stop">
                  <img
                    className="thumbnail"
                    src={placeImageUrl(s.id, 'thumbnail')}
                    width={56}
                    height={56}
                    alt=""
                  />
                  <span>
                    <strong>
                      {i + 1}. {s.title}
                    </strong>
                    <br />
                    <PlaceName answer={articleOf(s)} />
                  </span>
                  <small>{given && describe(given)}</small>
                </li>
              )
            })}
          </ol>
          <ShortImageryCredit />
        </div>
      )
    }
    return (
      <>
        <StopImage key={stop.id} stop={stop} revealed={!!answer} />
        <div key={`${stop.id}-${!!answer}`} className="lesson-text appear">
          <h2>{stop.title}</h2>
          <p className="lesson-facts">{stop.source}</p>
          {answer ? (
            <>
              <Paragraphs texts={stop.outcome} />
              <aside className="scenario-place">
                <h3>
                  <PlaceName answer={articleOf(stop)} />
                </h3>
                <p>{stop.place}</p>
              </aside>
            </>
          ) : (
            <Paragraphs texts={stop.story} />
          )}
        </div>
      </>
    )
  }

  function status() {
    if (stage === 'intro') return t.scenario.howItWorks
    if (stage === 'ending') return t.scenario.journeyDone
    if (answer) {
      const away =
        answer.distanceMeters === 0
          ? t.onIt
          : t.away(formatDistance(answer.distanceMeters))
      return answer.foundAt === undefined
        ? `**${away}.** ${t.scenario.itWasHere}`
        : `**${away}**`
    }
    return lastMiss === undefined
      ? stop.quest
      : `**${t.away(formatDistance(lastMiss))}.** ${t.scenario.tryAgain} ${stop.hint}`
  }

  return (
    <main className="game learn scenario">
      <header>
        {stage === 'stops' ? (
          <LeaveButton texts={t.scenario} onLeave={onExit} />
        ) : (
          <button type="button" onClick={onExit}>
            {t.menu}
          </button>
        )}
        <div>
          {scenario.title}
          {stage === 'stops' && (
            <small className="played-options">
              {t.scenario.stop(index + 1, stops.length)}
            </small>
          )}
        </div>
        <Toggles />
      </header>
      <article ref={article} className="lesson">
        {text()}
      </article>
      <section className="guess">
        <GuessMap
          round={stage === 'ending' ? stops.length : index}
          satelliteAllowed
          thumbnailShown={false}
          guess={guess}
          answer={stage === 'stops' ? answer?.nearest : undefined}
          answerLabel={stop.name.replace(/,.*/, '')}
          shape={stage === 'stops' && answer ? stop.shape : undefined}
          widthKm={stop.widthKm}
          namesAllowed={!guessing}
          onGuess={guessing ? setGuess : undefined}
          recentered={recentered}
          view={view}
          route={route}
          visited={visited}
        />
        <footer className="coach">
          <div
            key={`${stage}-${index}-${misses.length}-${!!answer}`}
            role="status"
            className="appear"
          >
            <p>
              <RichText>{status()}</RichText>
            </p>
          </div>
          <div className="actions">
            {stage !== 'intro' && !guessing && (
              <button
                type="button"
                onClick={() => setRecentered(recentered + 1)}
              >
                {t.recenter}
              </button>
            )}
            {stage === 'intro' ? (
              <button
                type="button"
                className="primary"
                onClick={() => {
                  playSound('click')
                  setStage('stops')
                }}
              >
                {t.scenario.begin}
              </button>
            ) : stage === 'ending' ? (
              <button type="button" className="primary" onClick={onExit}>
                {t.learn.backToMenu}
              </button>
            ) : (
              <button
                type="button"
                className="primary"
                disabled={!guess && !answer}
                onClick={answer ? goOn : check}
              >
                {!answer
                  ? t.learn.check
                  : next
                    ? t.scenario.goOn
                    : t.scenario.end}
              </button>
            )}
          </div>
        </footer>
      </section>
    </main>
  )
}

const Paragraphs = ({ texts }: { texts: string[] }) =>
  texts.map((paragraph) => <p key={paragraph}>{paragraph}</p>)

/** The place from above: a clue before it is found. */
function StopImage({
  stop,
  revealed,
}: {
  stop: ScenarioStop
  revealed: boolean
}) {
  const [shown, setShown] = useState(false)
  return (
    <div className="lesson-image">
      <img
        className="zoom-in"
        src={placeImageUrl(stop.id, 'full')}
        alt={revealed ? t.learn.imageAlt(stop.name) : t.game.imageAlt}
        onLoad={() => setShown(true)}
        onError={() => setShown(true)}
      />
      {!shown && <Loading over="parent" />}
      <ShortImageryCredit />
    </div>
  )
}
