import {
  ATTEMPTS_PER_STOP,
  type Coordinates,
  type Note,
  nearestInShape,
  type Scenario as ScenarioData,
  type ScenarioStop,
  type Source,
  smoothPath,
} from '@game/core'
import { useEffect, useMemo, useRef, useState } from 'react'
import { ButtonIcon } from './ButtonIcon.tsx'
import { FoldButton } from './FoldButton.tsx'
import { GuessMap, type Leg } from './GuessMap.tsx'
import { ShortImageryCredit } from './ImageryCredit.tsx'
import { LeaveButton } from './LeaveButton.tsx'
import { Loading } from './Loading.tsx'
import { language as currentLanguage, formatDistance, t } from './language.ts'
import { MenuButton } from './MenuButton.tsx'
import {
  rememberAnswers,
  rememberCompleted,
  type StopAnswer,
  scenarioAnswers,
} from './memory.ts'
import { ownSong } from './own-music.ts'
import { PlaceName } from './PlaceName.tsx'
import { placeImageUrl } from './places.ts'
import { RichText } from './RichText.tsx'
import { RouteLine } from './RouteLine.tsx'
import { Screen } from './Screen.tsx'
import { SongPlayer } from './SongPlayer.tsx'
import { paintingUrl, soundUrl } from './scenario-files.ts'
import {
  playBackground,
  playSound,
  preloadBackground,
  useMuted,
} from './sounds.ts'
import { Thumbnail } from './Thumbnail.tsx'
import { Toggles } from './Toggles.tsx'
import { useMainButton } from './useMainButton.ts'

interface Props {
  scenario: ScenarioData
  onExit: () => void
}

interface Miss extends Coordinates {
  distanceMeters: number
}

/**
 * One for each traveller. They also differ in lightness, for those who see
 * colors differently, and stand out from the green of the answer.
 */
const ROUTE_COLORS = ['#b45309', '#7c3aed', '#0b3954', '#be185d'] as const

const colorOf = ({ traveller = 0 }: ScenarioStop) =>
  ROUTE_COLORS[traveller] ?? ROUTE_COLORS[0]

/** The way to a stop, around the land in between. */
function legTo(stop: ScenarioStop) {
  if (stop.route.length === 0) return []
  return smoothPath([...stop.route.map(([lon, lat]) => ({ lat, lon })), stop])
}

/** Tells a story from place to place. The player finds each on the map. */
export function Scenario({ scenario, onExit }: Props) {
  const { stops, view, notes, travellers } = scenario
  const [stage, setStage] = useState<'intro' | 'stops' | 'ending'>('intro')
  const [answers, setAnswers] = useState<StopAnswer[]>(() =>
    scenarioAnswers(scenario.id).slice(0, stops.length),
  )
  // The first without an answer, or the last if only the ending is left.
  const [index, setIndex] = useState(Math.min(answers.length, stops.length - 1))
  const [guess, setGuess] = useState<Coordinates>()
  /** Wrong guesses at this stop, which stay on the map. */
  const [misses, setMisses] = useState<Miss[]>([])
  const [recentered, setRecentered] = useState(0)
  /** The text is narrow, to leave more room for the map. */
  const [folded, setFolded] = useState(false)
  const article = useRef<HTMLElement>(null)
  const mainButton = useMainButton()

  const stop = stops[index] as ScenarioStop
  const answer = answers[index]
  const next = stops[index + 1]
  const guessing = stage === 'stops' && !answer
  const resuming = stage === 'intro' && answers.length > 0

  const route = useMemo<Leg[]>(
    () =>
      stops
        .slice(0, answers.length)
        .map((reached) => ({ color: colorOf(reached), path: legTo(reached) })),
    [stops, answers.length],
  )
  const visited = useMemo(
    () =>
      stops.slice(0, answers.length).map((s) => ({
        ...s,
        imageUrl: placeImageUrl(s.id, 'thumbnail'),
        color: colorOf(s),
      })),
    [stops, answers.length],
  )
  /** Only those whose journey has begun, and who made one. */
  const legend = travellers?.flatMap((name, traveller) => {
    const first = visited.find((s) => s.traveller === traveller)
    const travels = stops.some(
      (s) => s.traveller === traveller && s.route.length > 0,
    )
    return first && travels ? [{ name, color: first.color }] : []
  })
  const firstMiss = misses[0]
  const missLabel =
    firstMiss && t.away(formatDistance(firstMiss.distanceMeters))
  const missed = useMemo(
    () =>
      firstMiss && missLabel ? { ...firstMiss, label: missLabel } : undefined,
    [firstMiss, missLabel],
  )

  const sound = stage === 'stops' ? stop.id : `${scenario.id}-${stage}`
  const picture = stage === 'stops' ? stop.id : scenario.id
  const muted = useMuted()
  const own = ownSong(sound)
  const [playerMissing, setPlayerMissing] = useState(false)
  // A file of whoever runs the game comes first.
  const song = own ? undefined : scenario.songs?.[sound]
  const piece =
    muted || song ? undefined : own ? own.title : scenario.music?.[sound]
  const nextSound = stage === 'intro' ? stop.id : next?.id
  useEffect(() => {
    // All have music for the beginning, which already plays in the list.
    const playing =
      (!song || playerMissing) && (scenario.hasSounds || stage === 'intro')
    playBackground(playing ? soundUrl(sound) : undefined)
    if (scenario.hasSounds && nextSound && !song) {
      preloadBackground(soundUrl(nextSound))
    }
  }, [scenario.hasSounds, stage, sound, nextSound, song, playerMissing])
  useEffect(() => () => playBackground(undefined), [])

  useEffect(() => {
    // So that the next one is there at once.
    const image = stage === 'intro' ? stop : next
    if (!image) return
    new Image().src = placeImageUrl(image.id, 'full')
    new Image().src = paintingUrl(image.id)
  }, [stage, stop, next])

  // biome-ignore lint/correctness/useExhaustiveDependencies: new text is read from its start
  useEffect(() => {
    if (!article.current) return
    article.current.scrollTop = 0
    // Not when it opens: the whole screen has the focus then.
    if (stage !== 'intro') article.current.focus({ preventScroll: true })
  }, [stage, index, answer])

  function check() {
    if (!guess) return
    const { nearest, distanceMeters } = nearestInShape(guess, stop.shape)
    const found = distanceMeters <= scenario.foundKm * 1000
    playSound(distanceMeters === 0 ? 'bullseye' : found ? 'near' : 'far')
    if (!found && misses.length + 1 < ATTEMPTS_PER_STOP) {
      setMisses([...misses, { ...guess, distanceMeters }])
      setGuess(undefined)
      return
    }
    const foundAt = found ? misses.length : undefined
    const given = [...answers, { foundAt, nearest, distanceMeters }]
    setAnswers(given)
    rememberAnswers(scenario.id, given)
  }

  function goOn() {
    if (!next) {
      playSound('finish')
      rememberCompleted(scenario.id)
      rememberAnswers(scenario.id, [])
      setStage('ending')
    } else {
      playSound('click')
      setIndex(index + 1)
    }
    setGuess(undefined)
    setMisses([])
  }

  function startAgain() {
    playSound('click')
    rememberAnswers(scenario.id, [])
    setAnswers([])
    setIndex(0)
    setStage('stops')
  }

  const lastMiss = misses.at(-1)
  const foundCount = answers.filter((a) => a.foundAt !== undefined).length
  const describe = ({ foundAt }: StopAnswer) =>
    foundAt === undefined
      ? t.scenario.shown
      : foundAt === 0
        ? t.scenario.firstTry
        : t.scenario.secondTry

  /** Whose journey a stop belongs to. */
  function traveller(of: ScenarioStop) {
    const name = travellers?.[of.traveller ?? -1]
    return (
      name && (
        <p className="traveller">
          <RouteLine color={colorOf(of)} />
          {name}
        </p>
      )
    )
  }

  function text() {
    if (stage === 'intro') {
      return (
        <div className="lesson-text appear">
          <h2>{scenario.title}</h2>
          <Paragraphs texts={scenario.intro} notes={notes} />
          <Sources sources={scenario.introSources} />
        </div>
      )
    }
    if (stage === 'ending') {
      return (
        <div className="lesson-text appear">
          <h2>{t.scenario.found(foundCount, stops.length)}</h2>
          <Paragraphs texts={scenario.ending} notes={notes} />
          <Sources sources={scenario.endingSources} />
          <ol className="scenario-stops">
            {stops.map((s, i) => {
              const given = answers[i]
              const begins = s.traveller !== stops[i - 1]?.traveller
              return (
                <li key={s.id} className="scenario-stop">
                  {begins && traveller(s)}
                  <Thumbnail placeId={s.id} size={56} />
                  <span>
                    <strong>
                      {i + 1}. {s.title}
                    </strong>
                    <br />
                    <PlaceName answer={s} />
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
          {traveller(stop)}
          <h2>{stop.title}</h2>
          <p className="lesson-facts">{stop.source}</p>
          {answer ? (
            <>
              <Paragraphs texts={stop.outcome} notes={notes} />
              <aside className="scenario-place">
                <h3>
                  <PlaceName answer={stop} />
                </h3>
                <p>
                  <RichText notes={notes}>{stop.place}</RichText>
                </p>
              </aside>
              <Sources sources={stop.sources} />
              <small className="scenario-sources">
                {t.scenario.picture}{' '}
                <a
                  className="source-link"
                  href={stop.picture.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {stop.picture.credit}
                </a>
              </small>
            </>
          ) : (
            <>
              <Paragraphs texts={stop.story} notes={notes} />
              <small className="scenario-sources">
                {t.scenario.sourcesLater}
              </small>
            </>
          )}
        </div>
      </>
    )
  }

  function status() {
    if (stage === 'intro') {
      return resuming
        ? t.scenario.resumeHelp
        : t.scenario.howItWorks(scenario.foundKm)
    }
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
      : `**${t.away(formatDistance(lastMiss.distanceMeters))}.** ${t.scenario.tryAgain} ${stop.hint}`
  }

  return (
    <Screen
      className={`game learn scenario ${folded ? 'folded' : ''}`}
      title={scenario.title}
      titleHidden
    >
      <header>
        {stage === 'stops' ? (
          <LeaveButton texts={t.scenario} onLeave={onExit} />
        ) : (
          <MenuButton onClick={onExit} />
        )}
        <div>
          {scenario.title}
          {stage === 'stops' && (
            <small className="played-options">
              {t.scenario.stop(index + 1, stops.length)}
            </small>
          )}
        </div>
        {piece && (
          <p className="music" title={piece}>
            <ButtonIcon name="music" />
            <span className="visually-hidden">{t.scenario.music} </span>
            <span className="music-name">{piece}</span>
          </p>
        )}
        <Toggles />
      </header>
      {/* It says nothing that the text does not. */}
      <div className="story-picture">
        <img
          key={picture}
          className="appear"
          src={paintingUrl(picture)}
          alt=""
        />
      </div>
      <article ref={article} className="lesson" tabIndex={-1}>
        {text()}
        {song && <SongPlayer track={song} onMissing={setPlayerMissing} />}
      </article>
      <FoldButton folded={folded} onToggle={() => setFolded(!folded)} />
      <section className="guess">
        <GuessMap
          locked={stage === 'intro'}
          round={stage === 'ending' ? stops.length : index}
          satelliteAllowed
          thumbnailShown={false}
          guess={guess}
          answer={stage === 'stops' ? answer?.nearest : undefined}
          shape={stage === 'stops' && answer ? stop.shape : undefined}
          widthKm={stop.widthKm}
          namesAllowed={!guessing}
          onGuess={guessing ? setGuess : undefined}
          recentered={recentered}
          view={view}
          route={route}
          visited={visited}
          legend={legend}
          arrived={stage === 'stops' && !!answer}
          missed={missed}
        />
        <footer className="coach">
          <div role="status">
            {/* Appears again for each step. */}
            <div
              key={`${stage}-${index}-${misses.length}-${!!answer}`}
              className="appear"
            >
              <p>
                <RichText notes={notes}>{status()}</RichText>
              </p>
            </div>
          </div>
          <div className="actions">
            {resuming && (
              <button type="button" onClick={startAgain}>
                {t.scenario.startAgain}
              </button>
            )}
            {stage !== 'intro' && (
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
                ref={mainButton}
                className="primary"
                onClick={() => {
                  playSound('click')
                  setStage('stops')
                }}
              >
                {resuming ? t.scenario.resume(index + 1) : t.scenario.begin}
              </button>
            ) : stage === 'ending' ? (
              <MenuButton primary label={t.learn.backToMenu} onClick={onExit} />
            ) : (
              <button
                type="button"
                ref={mainButton}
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
    </Screen>
  )
}

const Paragraphs = ({ texts, notes }: { texts: string[]; notes: Note[] }) =>
  texts.map((paragraph) => (
    <p key={paragraph}>
      <RichText notes={notes}>{paragraph}</RichText>
    </p>
  ))

/** Other sites, so that anyone can check. Marked if in another language. */
const Sources = ({ sources }: { sources: Source[] }) => (
  <small className="scenario-sources">
    {t.scenario.sources}{' '}
    {sources.map(({ label, url, language }, i) => (
      <span key={label}>
        {i > 0 && ' · '}
        <a
          className="source-link"
          href={url}
          hrefLang={language}
          target="_blank"
          rel="noreferrer"
        >
          {label}
        </a>
        {language !== currentLanguage && ` (${language})`}
      </span>
    ))}
  </small>
)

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
