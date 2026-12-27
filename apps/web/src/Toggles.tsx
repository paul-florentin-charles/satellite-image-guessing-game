import { SoundButton } from './SoundButton.tsx'
import { ThemeButton } from './ThemeButton.tsx'

/** The theme and sound buttons, on every screen. */
export function Toggles() {
  return (
    <div className="toggles">
      <ThemeButton />
      <SoundButton />
    </div>
  )
}
