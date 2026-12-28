import {
  type Coordinates,
  comboMultiplier,
  DEFAULT_DIFFICULTY,
  type GameOptions,
  type GameStart,
  hasSatelliteView,
  maxScore,
  ROUND_SECONDS,
  type RoundResult,
} from '@game/core'
import { useEffect, useRef, useState } from 'react'
import {
  closeImage,
  openImage,
  preloadImage,
  sendGuess,
  startRound,
} from './api.ts'
import { ConfirmDialog } from './ConfirmDialog.tsx'
import { GuessMap } from './GuessMap.tsx'
import { comboHelp, describeOptions } from './labels.ts'
import {
  formatDistance,
  formatMultiplier,
  formatNumber,
  t,
} from './language.ts'
import { useCountUp } from './motion.ts'
import { PlaceName } from './PlaceName.tsx'
import { Puzzle } from './Puzzle.tsx'
import { RichText } from './RichText.tsx'
import { Summary } from './Summary.tsx'
import { playSound } from './sounds.ts'
import { Timer } from './Timer.tsx'
import { Toggles } from './Toggles.tsx'

/** The clock ticks during the last seconds of a round. */
const TICKING_SECONDS = 5

function resultSound(result: RoundResult) {
  const share = result.score / maxScore(result)
  if (share >= 0.8) return 'bullseye'
  return share >= 0.3 ? 'near' : 'far'
}

interface Props {
  game: GameStart
  /** What the player chose. The server never confirms it. */
  options: GameOptions
  onPlayAgain: () => Promise<void>
  onLearn: (ids: string[]) => void
  onExit: () => void
}

export function Game({ game, options, onPlayAgain, onLearn, onExit }: Props) {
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
  const shownTotal = useCountUp(total)
  const isLast = round === rounds - 1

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

  /** Starts the clock, and shows what the round asks at the same time. */
  async function open(next: number) {
    const url = imageUrls[next]
    // First, so that loading does not count.
    if (url) await preloadImage(url)
    const { imageKey, placeName } = await startRound(gameId, next)
    if (url && imageKey) setImage(await openImage(url, imageKey))
    setPlaceName(placeName)
    setStartedAt(Date.now())
  }

  const begin = () => run(() => open(round))

  // biome-ignore lint/correctness/useExhaustiveDependencies: later rounds are opened by the button
  useEffect(() => {
    begin()
  }, [])

  useEffect(() => {
    if (image) return () => closeImage(image)
  }, [image])

  const submit = () =>
    run(async () => {
      const next = await sendGuess(gameId, round, guess)
      setResults((previous) => [...previous, next])
      // Running out of time has its own sound.
      if (!timeUp) playSound(resultSound(next))
    })

  useEffect(() => {
    if (!timed || startedAt === undefined || result) return
    const left = startedAt + ROUND_SECONDS * 1000 - Date.now()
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
  }, [timed, startedAt, result])

  // Send whatever is on the map when time runs out. After an error the
  // player can retry with the button.
  useEffect(() => {
    if (timeUp && !result && !busy && !error) submit()
  })

  const nextRound = () =>
    run(async () => {
      playSound('click')
      await open(round + 1)
      setTimeUp(false)
      setSmall(false)
      setGuess(undefined)
      setRound(round + 1)
    })

  const finish = () => {
    playSound('finish')
    setFinished(true)
  }

  // Enter does what the main button does, wherever the focus is.
  const mainButton = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Enter' || event.repeat || quitDialog.current?.open)
        return
      // Focused buttons and links already react to Enter themselves.
      if (event.target instanceof Element && event.target.closest('button, a'))
        return
      mainButton.current?.click()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  if (finished) {
    return (
      <Summary
        gameId={gameId}
        mode={mode}
        options={options}
        timed={timed}
        results={results}
        onPlayAgain={onPlayAgain}
        onLearn={onLearn}
        onExit={onExit}
      />
    )
  }

  return (
    <main
      className={`game ${mode === 'find' ? 'find' : ''} ${small ? 'small' : ''}`}
    >
      <header>
        <button type="button" onClick={() => quitDialog.current?.showModal()}>
          {t.menu}
        </button>
        <div>
          <span>{t.game.round(round + 1, rounds)}</span>
          <small className="played-options">{describeOptions(options)}</small>
        </div>
        {timed && (
          <Timer startedAt={startedAt} finalSeconds={result?.seconds} />
        )}
        <strong key={multiplier} className="combo" title={comboHelp(mode)}>
          {formatMultiplier(multiplier)}
        </strong>
        {placeName && (
          <h2 className="prompt">
            <RichText>{t.game.find(placeName)}</RichText>
          </h2>
        )}
        <strong className="total">{t.points(formatNumber(shownTotal))}</strong>
        <Toggles />
      </header>
      {mode === 'guess' && (
        <Puzzle
          image={image}
          // The next one is being opened.
          loading={busy && result !== undefined}
          small={small}
          onToggle={() => setSmall(!small)}
        />
      )}
      <section className="guess">
        <GuessMap
          round={round}
          satelliteAllowed={hasSatelliteView(
            options.difficulty ?? DEFAULT_DIFFICULTY,
          )}
          thumbnailShown={small}
          guess={guess}
          answer={result && (result.nearest ?? result.answer)}
          shape={result?.answer.shape}
          widthKm={result?.answer.widthKm}
          // Reading the names would be cheating.
          namesAllowed={mode === 'guess' || result !== undefined}
          onGuess={result || timeUp ? undefined : setGuess}
          recentered={recentered}
        />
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
              </>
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
                {isLast ? t.game.seeResults : t.game.nextRound}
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
        title={t.game.leave}
        cancel={t.game.keepPlaying}
        confirm={t.game.leaveNow}
        onConfirm={onExit}
      >
        {t.game.scoreLost}
        {timed && ` ${t.game.clockRuns}`}
      </ConfirmDialog>
    </main>
  )
}
