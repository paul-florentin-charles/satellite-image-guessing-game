import { useEffect, useRef, useState } from 'react'

/** Some people get sick from animations, and tell their system so. */
export const reducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Calls back on every frame with how far it is, from 0 to 1. Returns how to
 * stop.
 */
export function animate(ms: number, onFrame: (progress: number) => void) {
  if (reducedMotion()) {
    onFrame(1)
    return () => {}
  }
  const start = performance.now()
  let frame = requestAnimationFrame(function step(now) {
    const progress = Math.min(1, Math.max(0, (now - start) / ms))
    onFrame(progress)
    if (progress < 1) frame = requestAnimationFrame(step)
  })
  return () => cancelAnimationFrame(frame)
}

/** Runs up to the value whenever it changes. */
export function useCountUp(value: number, ms = 600, from = value): number {
  const [shown, setShown] = useState(from)
  const latest = useRef(from)
  useEffect(() => {
    const start = latest.current
    if (start === value) return
    return animate(ms, (progress) => {
      // Fast at first, then slowing down.
      const eased = 1 - (1 - progress) ** 3
      latest.current = Math.round(start + (value - start) * eased)
      setShown(latest.current)
    })
  }, [value, ms])
  return reducedMotion() ? value : shown
}
