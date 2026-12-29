import { LanguageButton } from './LanguageButton.tsx'
import { SoundButton } from './SoundButton.tsx'
import { ThemeButton } from './ThemeButton.tsx'
import { TimeLimitButton } from './TimeLimitButton.tsx'

interface Props {
  /** With the time limits: elsewhere, the game already has its own. */
  inMenu?: boolean
}

/** The language, theme and sound buttons, on every screen. */
export function Toggles({ inMenu }: Props) {
  return (
    <div className="toggles">
      <LanguageButton />
      {inMenu && <TimeLimitButton />}
      <ThemeButton />
      <SoundButton />
    </div>
  )
}
