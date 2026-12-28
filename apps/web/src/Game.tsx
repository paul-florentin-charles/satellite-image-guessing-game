import {
  type Coordinates,
  comboMultiplier,
  DEFAULT_DIFFICULTY,
  formatDistance,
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
import { GuessMap } from './GuessMap.tsx'
import { ShortImageryCredit } from './ImageryCredit.tsx'
import { COMBO_HELP, describeOptions } from './labels.ts'
import { PlaceName } from './PlaceName.tsx'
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

/** Four arms around a dot, which marks the exact point. */
const CROSS = 'M0 -18V-5M0 5V18M-18 0H-5M5 0H18M0 0h.01'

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
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string>()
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
  const isLast = round === rounds - 1

  async function run(action: () => Promise<void>) {
    setBusy(true)
    setError(undefined)
    try {
      await action()
    } catch {
      setError('Something went wrong. Please try again.')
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
        setError(undefined)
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
          Menu
        </button>
        <div>
          <span>
            Round {round + 1} / {rounds}
          </span>
          <small className="played-options">{describeOptions(options)}</small>
        </div>
        {timed && (
          <Timer startedAt={startedAt} finalSeconds={result?.seconds} />
        )}
        <strong className="combo" title={COMBO_HELP[mode]}>
          ×{multiplier}
        </strong>
        {placeName && (
          <h2 className="prompt">
            Find <strong>{placeName}</strong>
          </h2>
        )}
        <strong className="total">{total.toLocaleString('en')} points</strong>
        <Toggles />
      </header>
      {mode === 'guess' && (
        <section className="puzzle">
          <button
            type="button"
            className="puzzle-toggle"
            aria-label={small ? 'Enlarge image' : 'Shrink image'}
            onClick={() => setSmall(!small)}
          >
            {image && (
              <img src={image} alt="Satellite view of a mystery place" />
            )}
            <svg className="target" viewBox="-20 -20 40 40" aria-hidden="true">
              <path d={CROSS} className="target-edge" />
              <path d={CROSS} />
            </svg>
          </button>
          <ShortImageryCredit />
        </section>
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
        />
        <footer>
          <div role="status">
            {error ? (
              error
            ) : result ? (
              <>
                <strong>
                  <PlaceName answer={result.answer} />
                </strong>
                <br />
                {result.distanceMeters === null
                  ? "Time's up! "
                  : result.distanceMeters === 0 && result.answer.shape
                    ? 'Right on it! '
                    : `${formatDistance(result.distanceMeters)} away: `}
                {timed &&
                  result.distanceMeters !== null &&
                  `${result.accuracyPoints.toLocaleString('en')} accuracy + ${result.timeBonus.toLocaleString('en')} speed = `}
                <strong>
                  {result.score.toLocaleString('en')} /{' '}
                  {maxScore(result).toLocaleString('en')}
                </strong>
              </>
            ) : (
              'Click the map where you think the place is'
            )}
          </div>
          {result ? (
            <button
              type="button"
              ref={mainButton}
              className="primary"
              onClick={isLast ? finish : nextRound}
              disabled={busy}
            >
              {isLast ? 'See results' : 'Next round'}
            </button>
          ) : startedAt === undefined && error ? (
            <button type="button" onClick={begin} disabled={busy}>
              Retry
            </button>
          ) : (
            <button
              type="button"
              ref={mainButton}
              className="primary"
              onClick={submit}
              disabled={busy || startedAt === undefined || (!guess && !timeUp)}
            >
              Guess
            </button>
          )}
        </footer>
      </section>
      <dialog ref={quitDialog} aria-labelledby="quit-title">
        <h2 id="quit-title">Leave this game?</h2>
        <p>Your score will be lost.{timed && ' The clock keeps running.'}</p>
        <form method="dialog">
          <button type="submit" className="primary">
            Keep playing
          </button>
          <button type="button" onClick={onExit}>
            Leave game
          </button>
        </form>
      </dialog>
    </main>
  )
}
