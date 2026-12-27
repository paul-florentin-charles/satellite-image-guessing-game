import {
  type Coordinates,
  formatDistance,
  type GameStart,
  MAX_ROUND_SCORE,
  ROUND_SECONDS,
  type RoundResult,
} from '@game/core'
import { useEffect, useRef, useState } from 'react'
import { preloadImage, sendGuess, startRound } from './api.ts'
import { GuessMap } from './GuessMap.tsx'
import { Summary } from './Summary.tsx'
import { Timer } from './Timer.tsx'

interface Props {
  game: GameStart
  onPlayAgain: () => Promise<void>
  onExit: () => void
}

export function Game({ game, onPlayAgain, onExit }: Props) {
  const { gameId, imageUrls, timed } = game
  const [round, setRound] = useState(0)
  const [startedAt, setStartedAt] = useState<number>()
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
  const total = results.reduce((sum, r) => sum + r.score, 0)
  const isLast = round === imageUrls.length - 1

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

  const begin = () =>
    run(async () => {
      await startRound(gameId, round)
      setStartedAt((current) => current ?? Date.now())
    })

  const submit = () =>
    run(async () => {
      const next = await sendGuess(gameId, round, guess)
      setResults((previous) => [...previous, next])
    })

  useEffect(() => {
    if (!timed || startedAt === undefined || result) return
    const left = startedAt + ROUND_SECONDS * 1000 - Date.now()
    const timeout = setTimeout(() => {
      setError(undefined)
      setTimeUp(true)
    }, left)
    return () => clearTimeout(timeout)
  }, [timed, startedAt, result])

  // Send whatever is on the map when time runs out. After an error the
  // player can retry with the button.
  useEffect(() => {
    if (timeUp && !result && !busy && !error) submit()
  })

  const nextRound = () =>
    run(async () => {
      const url = imageUrls[round + 1]
      if (url) await preloadImage(url)
      setStartedAt(undefined)
      setTimeUp(false)
      setSmall(false)
      setGuess(undefined)
      setRound(round + 1)
    })

  if (finished) {
    return (
      <Summary
        timed={timed}
        results={results}
        onPlayAgain={onPlayAgain}
        onExit={onExit}
      />
    )
  }

  return (
    <main className={small ? 'game small' : 'game'}>
      <header>
        <button type="button" onClick={() => quitDialog.current?.showModal()}>
          Menu
        </button>
        <span>
          Round {round + 1} / {imageUrls.length}
        </span>
        {timed && (
          <Timer startedAt={startedAt} finalSeconds={result?.seconds} />
        )}
        <strong className="total">{total.toLocaleString('en')} points</strong>
      </header>
      <section className="puzzle">
        <button
          type="button"
          className="puzzle-toggle"
          aria-label={small ? 'Enlarge image' : 'Shrink image'}
          onClick={() => setSmall(!small)}
        >
          <img
            key={round}
            src={imageUrls[round]}
            alt="Satellite view of a mystery place"
            onLoad={begin}
            onError={() => setError('The image could not be loaded.')}
          />
          <span className="target" />
          <span className="hint">{small ? 'Enlarge' : 'Shrink'}</span>
        </button>
        <small>
          <a href="https://s2maps.eu">Sentinel-2 cloudless</a> by EOX IT
          Services GmbH (contains modified Copernicus Sentinel data 2016 &amp;
          2017),{' '}
          <a href="https://creativecommons.org/licenses/by/4.0/">CC BY</a>
        </small>
      </section>
      <section className="guess">
        <GuessMap
          round={round}
          thumbnailShown={small}
          guess={guess}
          answer={result?.answer}
          onGuess={result || timeUp ? undefined : setGuess}
        />
        <footer>
          <div role="status">
            {error ? (
              error
            ) : result ? (
              <>
                <strong>{result.answer.name}</strong>
                <br />
                {result.distanceMeters === null
                  ? "Time's up! "
                  : `${formatDistance(result.distanceMeters)} away: `}
                {timed &&
                  result.distanceMeters !== null &&
                  `${result.accuracyPoints.toLocaleString('en')} accuracy + ${result.timeBonus.toLocaleString('en')} speed = `}
                <strong>
                  {result.score.toLocaleString('en')} /{' '}
                  {MAX_ROUND_SCORE.toLocaleString('en')}
                </strong>
              </>
            ) : (
              'Click the map where you think the place is'
            )}
          </div>
          {result ? (
            <button
              type="button"
              className="primary"
              onClick={isLast ? () => setFinished(true) : nextRound}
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
