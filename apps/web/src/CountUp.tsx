import { useCountUp } from './motion.ts'

interface Props {
  value: number
  ms?: number
  /** Where it starts. Leave out to only show later changes. */
  from?: number
  children: (shown: number) => string
}

/**
 * Runs up to the value whenever it changes. On its own, so that nothing else
 * on the screen renders again at every frame.
 */
export const CountUp = ({ value, ms, from, children }: Props) =>
  children(useCountUp(value, ms, from))
