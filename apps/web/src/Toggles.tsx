import { LanguageButton } from './LanguageButton.tsx'
import { SoundButton } from './SoundButton.tsx'
import { ThemeButton } from './ThemeButton.tsx'

interface Props {
  /** Only in the menu: elsewhere, names are already loaded in a language. */
  withLanguage?: boolean
}

/** The theme and sound buttons, on every screen. */
export function Toggles({ withLanguage }: Props) {
  return (
    <div className="toggles">
      {withLanguage && <LanguageButton />}
      <ThemeButton />
      <SoundButton />
    </div>
  )
}
