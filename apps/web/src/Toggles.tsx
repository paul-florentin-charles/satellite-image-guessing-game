import { LanguageButton } from './LanguageButton.tsx'
import { SoundButton } from './SoundButton.tsx'
import { ThemeButton } from './ThemeButton.tsx'
import { TimeLimitButton } from './TimeLimitButton.tsx'

interface Props {
  /**
   * Also those that only the menu has: elsewhere, names are already loaded in
   * a language, and the game has its time limits.
   */
  inMenu?: boolean
}

/** The theme and sound buttons, on every screen. */
export function Toggles({ inMenu }: Props) {
  return (
    <div className="toggles">
      {inMenu && (
        <>
          <LanguageButton />
          <TimeLimitButton />
        </>
      )}
      <ThemeButton />
      <SoundButton />
    </div>
  )
}
