import { LanguageButton } from './LanguageButton.tsx'
import { SoundButton } from './SoundButton.tsx'
import { ThemeButton } from './ThemeButton.tsx'
import { TimeLimitButton } from './TimeLimitButton.tsx'

interface Props {
  /** On the screens around a game. A game keeps those it started with. */
  withTimeLimits?: boolean
}

/** The language, theme and sound buttons, on every screen. */
export function Toggles({ withTimeLimits }: Props) {
  return (
    <div className="toggles">
      <LanguageButton />
      {withTimeLimits && <TimeLimitButton />}
      <ThemeButton />
      <SoundButton />
    </div>
  )
}
