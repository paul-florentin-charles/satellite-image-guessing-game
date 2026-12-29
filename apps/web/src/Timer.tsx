import { useEffect, useState } from 'react'
import { t } from './language.ts'

interface Props {
  /** How long the round lasts. */
  seconds: number
  startedAt: number | undefined
  /** The server's time once the round is over. */
  finalSeconds: number | undefined
}

/** When a screen reader says so. More often would talk over the game. */
const WARNING_SECONDS = 10

/** Counts down the seconds left in the round. */
export function Timer({ seconds, startedAt, finalSeconds }: Props) {
  const [now, setNow] = useState(Date.now)
  const running = startedAt !== undefined && finalSeconds === undefined

  useEffect(() => {
    if (!running) return
    setNow(Date.now())
    const interval = setInterval(() => setNow(Date.now()), 250)
    return () => clearInterval(interval)
  }, [running])

  // The first time shown may be from just before the start.
  const elapsed = Math.max(0, (now - (startedAt ?? now)) / 1000)
  const left = Math.max(0, Math.ceil(seconds - (finalSeconds ?? elapsed)))
  return (
    <>
      <span
        className={left <= WARNING_SECONDS ? 'timer urgent' : 'timer'}
        role="timer"
      >
        {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}
      </span>
      <span className="visually-hidden" role="status">
        {running &&
          left > 0 &&
          left <= WARNING_SECONDS &&
          t.game.secondsLeft(WARNING_SECONDS)}
      </span>
    </>
  )
}
