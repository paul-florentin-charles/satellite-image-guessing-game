import { ButtonIcon } from './ButtonIcon.tsx'
import { t } from './language.ts'

interface Props {
  folded: boolean
  onToggle: () => void
}

/** On the edge between a text and the map, to give the map more room. */
export function FoldButton({ folded, onToggle }: Props) {
  const label = folded ? t.scenario.unfold : t.scenario.fold
  return (
    <button
      type="button"
      className="fold-button"
      aria-label={label}
      title={label}
      onClick={onToggle}
    >
      <ButtonIcon name="down" />
    </button>
  )
}
