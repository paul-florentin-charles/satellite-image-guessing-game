import { ROUND_SECONDS } from '@game/core'
import { useEffect, useState } from 'react'

interface Props {
  startedAt: number | undefined
  /** The server's time once the round is over. */
  finalSeconds: number | undefined
}

/** Counts down the seconds left in the round. */
export function Timer({ startedAt, finalSeconds }: Props) {
  const [now, setNow] = useState(Date.now)
  const running = startedAt !== undefined && finalSeconds === undefined

  useEffect(() => {
    if (!running) return
    setNow(Date.now())
    const interval = setInterval(() => setNow(Date.now()), 250)
    return () => clearInterval(interval)
  }, [running])

  const elapsed = startedAt === undefined ? 0 : (now - startedAt) / 1000
  const left = Math.max(0, Math.ceil(ROUND_SECONDS - (finalSeconds ?? elapsed)))
  return (
    <span className={left <= 10 ? 'timer urgent' : 'timer'} role="timer">
      {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}
    </span>
  )
}
