import { ButtonIcon } from './ButtonIcon.tsx'
import { t } from './language.ts'

interface Props {
  /** When nothing else on the screen matters more. */
  primary?: boolean
  label?: string
  onClick: () => void
}

/** Goes back to the menu, and looks the same on every screen. */
export const MenuButton = ({ primary, label = t.menu, onClick }: Props) => (
  <button
    type="button"
    className={`with-symbol menu-button ${primary ? 'primary' : ''}`}
    onClick={onClick}
  >
    <ButtonIcon name="home" />
    {label}
  </button>
)
