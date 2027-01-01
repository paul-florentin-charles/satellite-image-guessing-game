import {
  type Coordinates,
  comboMultiplier,
  DEFAULT_DIFFICULTY,
  type GameOptions,
  type GameStart,
  hasBorders,
  hasSatelliteView,
  maxScore,
  ROUND_SECONDS,
  type RoundResult,
  VERSUS_BREAK_SECONDS,
  VERSUS_SECONDS,
  type VersusEnd,
} from '@game/core'
import { type ReactNode, useEffect, useMemo, useRef, useState } from 'react'
import { AboutPlace } from './AboutPlace.tsx'
import {
  closeImage,
  fetchPlaces,
  openImage,
  preloadImage,
  sendGuess,
  startRound,
} from './api.ts'
import { ConfirmDialog } from './ConfirmDialog.tsx'
import { CountUp } from './CountUp.tsx'
import { GuessMap } from './GuessMap.tsx'
import { categoryLabel, comboHelp, describeOptions } from './labels.ts'
import {
  formatDistance,
  formatMultiplier,
  formatNumber,
  t,
} from './language.ts'
import { MenuButton } from './MenuButton.tsx'
import { PlaceName } from './PlaceName.tsx'
import { Puzzle } from './Puzzle.tsx'
import { RichText } from './RichText.tsx'
import { Screen } from './Screen.tsx'
import { Summary } from './Summary.tsx'
import { playSound } from './sounds.ts'
import { Timer } from './Timer.tsx'
import { Toggles } from './Toggles.tsx'
import { useCountdown } from './useCountdown.ts'
import { useMainButton } from './useMainButton.ts'
import { useNewLanguage } from './useNewLanguage.ts'

/** The clock ticks during the last seconds of a round. */
const TICKING_SECONDS = 5

function resultSound(result: RoundResult) {
  const share = result.score / maxScore(result)
  if (share >= 0.8) return 'bullseye'
  return share >= 0.3 ? 'near' : 'far'
}

/** Where a game stands in its challenge. */
export interface ChallengeState {
  /** From 1. */
  number: number
  games: number
  /** The points this game takes to go on. 0 in the last one. */
  pass: number
  /** Of its finished games. */
  scores: number[]
  onFinished: (score: number) => void
  /** Undefined when the challenge is over. */
  onNext: (() => void) | undefined
}

/** Who the game is against. */
export interface VersusState {
  opponent: string
  picture: ReactNode
  ownPicture: ReactNode
  /** The opponent never came. */
  onCancelled: () => void
}

interface Props {
  game: GameStart
  /** What the player chose. The server never confirms it. */
  options: GameOptions
  /** Leave out for a game on its own. */
  challenge?: ChallengeState
  versus?: VersusState
  onPlayAgain: () => Promise<void>
  onLearn: (ids: string[]) => void
  onExit: () => void
}

export function Game(props: Props) {
  const { game, options, challenge, versus, onPlayAgain, onLearn, onExit } =
    props
  const { gameId, mode, rounds, imageUrls, timed } = game
  const [round, setRound] = useState(0)
  const [startedAt, setStartedAt] = useState<number>()
  /** What the round asks: an image to place, or a name to find. */
  const [image, setImage] = useState<string>()
  const [placeName, setPlaceName] = useState<string>()
  const [timeUp, setTimeUp] = useState(false)
  const [guess, setGuess] = useState<Coordinates>()
  const [results, setResults] = useState<RoundResult[]>([])
  const [finished, setFinished] = useState(false)
  /** Against another player: waiting for their guess. */
  const [sent, setSent] = useState(false)
  const [end, setEnd] = useState<VersusEnd>()
  /** Shows the image as a thumbnail over a full-width map. */
  const [small, setSmall] = useState(false)
  const [recentered, setRecentered] = useState(0)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(false)
  const quitDialog = useRef<HTMLDialogElement>(null)

  const result = results[round]
  /** What this round counts for. */
  const multiplier = comboMultiplier(
    results.slice(0, round).map(({ distanceMeters, answer }) => ({
      distanceMeters,
      widthKm: answer.widthKm,
    })),
    mode,
  )
  const total = results.reduce((sum, r) => sum + r.score, 0)
  const difficulty = options.difficulty ?? DEFAULT_DIFFICULTY
  const limit = !timed
    ? undefined
    : versus
      ? VERSUS_SECONDS
      : ROUND_SECONDS[difficulty]
  const isLast = round === rounds - 1 || end !== undefined
  const opponentRound = result?.opponent
  const opponent = versus?.opponent
  const rival = useMemo(
    () =>
      opponentRound?.guess && opponent
        ? { ...opponentRound.guess, label: opponent }
        : undefined,
    [opponentRound, opponent],
  )

  async function run(action: () => Promise<void>) {
    setBusy(true)
    setError(false)
    try {
      await action()
    } catch {
      setError(true)
    } finally {
      setBusy(false)
    }
  }

  // Load the next image while this round is being played.
  useEffect(() => {
    const next = imageUrls[round + 1]
    // A failure shows up when the round opens, where it can be retried.
    if (next) preloadImage(next).catch(() => {})
  }, [imageUrls, round])

  /**
   * Starts the clock, and shows what the round asks at the same time. False
   * when there is no such round, because the opponent left.
   */
  async function open(next: number): Promise<boolean> {
    const url = imageUrls[next]
    // First, so that loading does not count.
    if (url) await preloadImage(url)
    const start = await startRound(gameId, next)
    if (start.cancelled) {
      versus?.onCancelled()
      return false
    }
    if (start.end) {
      setEnd(start.end)
      finish()
      return false
    }
    const { imageKey, placeName, elapsedSeconds = 0 } = start
    if (url && imageKey) setImage(await openImage(url, imageKey))
    setPlaceName(placeName)
    setStartedAt(Date.now() - elapsedSeconds * 1000)
    return true
  }

  const begin = () =>
    run(async () => {
      await open(round)
    })

  // biome-ignore lint/correctness/useExhaustiveDependencies: later rounds are opened by the button
  useEffect(() => {
    begin()
  }, [])

  useEffect(() => {
    if (!image) return
    return () => closeImage(image)
  }, [image])

  const submit = () =>
    run(async () => {
      if (versus) setSent(true)
      const next = await sendGuess(gameId, round, guess)
      setEnd(next.end)
      setResults((previous) => [...previous, next])
      // Running out of time has its own sound.
      if (!timeUp) playSound(resultSound(next))
    })

  useEffect(() => {
    if (limit === undefined || startedAt === undefined || result || sent) return
    const left = startedAt + limit * 1000 - Date.now()
    const timeouts = [
      setTimeout(() => {
        playSound('timeUp')
        setError(false)
        setTimeUp(true)
      }, left),
    ]
    for (let second = 1; second <= TICKING_SECONDS; second++) {
      const delay = left - second * 1000
      if (delay >= 0) {
        timeouts.push(setTimeout(() => playSound('tick'), delay))
      }
    }
    return () => timeouts.forEach(clearTimeout)
  }, [limit, startedAt, result, sent])

  // Send whatever is on the map when time runs out. After an error the
  // player can retry with the button.
  useEffect(() => {
    if (timeUp && !result && !busy && !error) submit()
  })

  useNewLanguage(async () => {
    const asking = placeName !== undefined && !result
    const ids = results.map((r) => r.answer.id)
    const [places, start] = await Promise.all([
      ids.length > 0 ? fetchPlaces(ids, mode) : [],
      // Does not restart the clock.
      asking ? startRound(gameId, round) : undefined,
    ])
    return () => {
      const answered = places.find((p) => p.id === result?.answer.id)
      if (start) setPlaceName(start.placeName)
      else if (placeName && answered) setPlaceName(answered.name)
      setResults((previous) =>
        previous.map((r) => {
          const place = places.find((p) => p.id === r.answer.id)
          if (!place) return r
          const { name, article, articleLanguage } = place
          return {
            ...r,
            answer: { ...r.answer, name, article, articleLanguage },
          }
        }),
      )
    }
  })

  const nextRound = () =>
    run(async () => {
      playSound('click')
      if (!(await open(round + 1))) return
      setTimeUp(false)
      setSent(false)
      setSmall(false)
      setGuess(undefined)
      setRound(round + 1)
    })

  function finish() {
    playSound('finish')
    setFinished(true)
    challenge?.onFinished(total)
  }

  // Nobody keeps the other waiting between two rounds.
  const breakLeft = useCountdown(
    versus && result && !isLast && !busy && !error
      ? VERSUS_BREAK_SECONDS
      : undefined,
    nextRound,
  )
  /** For the opponent, who may take as long as the round lasts. */
  const waiting = versus && busy && (sent || startedAt === undefined)
  const opponentTotal =
    end?.opponentScore ?? results.at(-1)?.opponent?.total ?? 0

  // Against another player there is no time to read.
  const about = result && !versus && (
    <AboutPlace key={result.answer.id} place={result.answer} />
  )
  const besideImage = mode === 'guess' && !small

  const mainButton = useMainButton()

  // biome-ignore lint/correctness/useExhaustiveDependencies: another button takes the place of the last one
  useEffect(() => {
    // Otherwise the keyboard would start again from the top of the page.
    if (document.activeElement === document.body) mainButton.current?.focus()
  }, [result, round, busy])

  if (finished) {
    return (
      <Summary
        gameId={gameId}
        mode={mode}
        options={options}
        timed={timed}
        results={results}
        challenge={challenge}
        versus={end && versus ? { ...versus, ...end } : undefined}
        onPlayAgain={onPlayAgain}
        onLearn={onLearn}
        onExit={onExit}
      />
    )
  }

  return (
    <Screen
      title={challenge ? t.challenge.name : versus ? t.versus.name : t.play}
      titleHidden
      className={`game ${mode === 'find' ? 'find' : ''} ${small ? 'small' : ''}`}
    >
      <header>
        <MenuButton onClick={() => quitDialog.current?.showModal()} />
        <div>
          <span>{t.game.round(round + 1, rounds)}</span>
          <small className="played-options">
            {challenge &&
              `${t.challenge.game(challenge.number, challenge.games)} · `}
            {versus
              ? `${t.versus.name} · ${categoryLabel(options.category)}`
              : describeOptions({ ...options, timed })}
          </small>
        </div>
        {limit !== undefined && (
          <Timer
            seconds={limit}
            startedAt={startedAt}
            finalSeconds={result?.seconds}
          />
        )}
        <strong key={multiplier} className="combo" title={comboHelp(mode)}>
          {formatMultiplier(multiplier)}
        </strong>
        {placeName && (
          <h2 className="prompt">
            <RichText>{t.game.find(placeName)}</RichText>
          </h2>
        )}
        <strong
          className="total"
          title={challenge?.pass ? t.challenge.levels : undefined}
        >
          <CountUp value={total}>
            {(shown) =>
              t.points(
                formatNumber(shown) +
                  (challenge?.pass ? ` / ${formatNumber(challenge.pass)}` : ''),
              )
            }
          </CountUp>
          {opponent && (
            <small className="rival-total">
              {versus?.picture}
              <RichText>
                {t.versus.score(opponent, formatNumber(opponentTotal))}
              </RichText>
            </small>
          )}
        </strong>
        <Toggles />
      </header>
      {mode === 'guess' && (
        <Puzzle
          image={image}
          // The next one is being opened.
          loading={busy && result !== undefined}
          small={small}
          onToggle={() => setSmall(!small)}
        >
          {besideImage && about}
        </Puzzle>
      )}
      <section className="guess">
        <GuessMap
          round={round}
          satelliteAllowed={hasSatelliteView(difficulty)}
          // Once answered, they show where it was.
          bordersAllowed={hasBorders(difficulty) || result !== undefined}
          thumbnailShown={small}
          guess={guess}
          answer={result && (result.nearest ?? result.answer)}
          shape={result?.answer.shape}
          widthKm={result?.answer.widthKm}
          // Reading the names would be cheating.
          namesAllowed={mode === 'guess' || result !== undefined}
          rival={rival}
          onGuess={result || timeUp || sent ? undefined : setGuess}
          recentered={recentered}
        >
          {besideImage ? undefined : about}
        </GuessMap>
        <footer>
          <div role="status">
            {error ? (
              t.errors.round
            ) : result ? (
              <>
                <strong>
                  <PlaceName answer={result.answer} />
                </strong>
                <br />
                {result.distanceMeters === null
                  ? `${t.game.timeUp} `
                  : result.distanceMeters === 0 && result.answer.shape
                    ? `${t.onIt} `
                    : t.away(formatDistance(result.distanceMeters)) + t.colon}
                {timed &&
                  result.distanceMeters !== null &&
                  `${t.game.parts(formatNumber(result.accuracyPoints), formatNumber(result.timeBonus))} = `}
                <strong className="score-sum">
                  {formatNumber(result.score)} /{' '}
                  {formatNumber(maxScore(result))}
                </strong>
                {opponentRound && opponent && (
                  <small className="rival-score">
                    <RichText>
                      {t.versus.score(
                        opponent,
                        formatNumber(opponentRound.score),
                      )}
                    </RichText>
                  </small>
                )}
              </>
            ) : waiting && opponent ? (
              t.versus.waiting(opponent)
            ) : (
              t.game.clickMap
            )}
          </div>
          {result ? (
            <div className="actions">
              <button
                type="button"
                onClick={() => setRecentered(recentered + 1)}
              >
                {t.recenter}
              </button>
              <button
                type="button"
                ref={mainButton}
                className="primary"
                onClick={isLast ? finish : nextRound}
                disabled={busy}
              >
                {isLast
                  ? t.game.seeResults
                  : versus && busy
                    ? t.versus.wait
                    : t.game.nextRound}
                {breakLeft !== undefined && (
                  <span aria-hidden="true"> ({breakLeft})</span>
                )}
              </button>
            </div>
          ) : startedAt === undefined && error ? (
            <button type="button" onClick={begin} disabled={busy}>
              {t.retry}
            </button>
          ) : (
            <button
              type="button"
              ref={mainButton}
              className="primary"
              onClick={submit}
              disabled={busy || startedAt === undefined || (!guess && !timeUp)}
            >
              {t.guess}
            </button>
          )}
        </footer>
      </section>
      <ConfirmDialog
        ref={quitDialog}
        title={
          challenge ? t.challenge.leave : versus ? t.versus.leave : t.game.leave
        }
        cancel={t.game.keepPlaying}
        confirm={challenge ? t.challenge.leaveNow : t.game.leaveNow}
        onConfirm={onExit}
      >
        {challenge
          ? t.challenge.leaveHelp
          : versus
            ? t.versus.leaveHelp
            : t.game.scoreLost}
        {timed && ` ${t.game.clockRuns}`}
      </ConfirmDialog>
    </Screen>
  )
}
