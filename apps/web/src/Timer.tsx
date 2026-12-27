import { useEffect, useState } from 'react'

interface Props {
  startedAt: number | undefined
  /** The server's time once the round is over. */
  finalSeconds: number | undefined
}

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
  const seconds = Math.max(0, Math.floor(finalSeconds ?? elapsed))
  return (
    <span className="timer" role="timer">
      {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}
    </span>
  )
}
