import { useEffect, useEffectEvent, useState } from 'react'

/**
 * Does something after a number of seconds, and tells how many are left.
 * Nothing happens while there is no number, and it starts over with one.
 */
export function useCountdown(seconds: number | undefined, action: () => void) {
  const [left, setLeft] = useState(seconds)
  const act = useEffectEvent(action)
  useEffect(() => {
    setLeft(seconds)
    if (seconds === undefined) return
    const end = Date.now() + seconds * 1000
    const interval = setInterval(() => {
      const rest = Math.ceil((end - Date.now()) / 1000)
      setLeft(Math.max(0, rest))
      if (rest > 0) return
      clearInterval(interval)
      act()
    }, 250)
    return () => clearInterval(interval)
  }, [seconds])
  return seconds === undefined ? undefined : left
}
