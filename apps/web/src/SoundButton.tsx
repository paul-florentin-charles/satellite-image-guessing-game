import { useState } from 'react'
import { t } from './language.ts'
import { isMuted, setMuted } from './sounds.ts'

/** From Tabler Icons (icons/LICENSE-tabler). */
const ON = [
  'M15 8a5 5 0 0 1 0 8',
  'M17.7 5a9 9 0 0 1 0 14',
  'M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a.8 .8 0 0 1 1.5 .5v14a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5',
]
const OFF = [
  'M15 8a5 5 0 0 1 1.912 4.934m-1.377 2.602a5 5 0 0 1 -.535 .464',
  'M17.7 5a9 9 0 0 1 2.362 11.086m-1.676 2.299a9 9 0 0 1 -.686 .615',
  'M9.069 5.054l.431 -.554a.8 .8 0 0 1 1.5 .5v2m0 4v8a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l1.294 -1.664',
  'M3 3l18 18',
]

export function SoundButton() {
  const [off, setOff] = useState(isMuted)
  const label = off ? t.settings.unmute : t.settings.mute
  return (
    <button
      type="button"
      className="icon-button"
      aria-label={label}
      title={label}
      onClick={() => {
        setMuted(!off)
        setOff(!off)
      }}
    >
      <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
        {(off ? OFF : ON).map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
    </button>
  )
}
