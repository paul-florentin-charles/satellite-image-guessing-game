import { t } from './language.ts'

interface Props {
  label?: string
  /** Covers the nearest positioned element, or the whole screen. */
  over?: 'parent' | 'screen'
}

/** A satellite around a globe. It waits a moment, so fast loads show nothing. */
export const Loading = ({ label = t.loading, over }: Props) => (
  <div className={over ? `loading over-${over}` : 'loading'} role="status">
    <span className="orbit" aria-hidden="true" />
    {label}
  </div>
)
