import { useState } from 'react'
import { t } from './language.ts'
import { hasTimeLimits, setTimeLimits } from './time-limits.ts'

/** From Tabler Icons (icons/LICENSE-tabler). */
const ON = [
  'M5 13a7 7 0 1 0 14 0a7 7 0 0 0 -14 0',
  'M14.5 10.5l-2.5 2.5',
  'M17 8l1 -1',
  'M14 3h-4',
]
const OFF = [
  'M16.862 16.859a7 7 0 1 1 -9.718 -9.718m2.879 -1.1a7 7 0 0 1 8.94 8.924',
  'M17 8l1 -1',
  'M14 3h-4',
  'M3 3l18 18',
]

export function TimeLimitButton() {
  const [on, setOn] = useState(hasTimeLimits)
  const label = on ? t.settings.timeLimitsOff : t.settings.timeLimitsOn
  return (
    <button
      type="button"
      className="icon-button"
      aria-label={label}
      title={label}
      onClick={() => {
        setTimeLimits(!on)
        setOn(!on)
      }}
    >
      <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
        {(on ? ON : OFF).map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
    </button>
  )
}
