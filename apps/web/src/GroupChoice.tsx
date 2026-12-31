import { CATEGORY_GROUPS, type CategoryGroup, GROUPS } from '@game/core'
import { CategoryIcon } from './CategoryIcon.tsx'
import { t } from './language.ts'

export const GROUP_ICONS = {
  geophysical: 'mountain',
  administrative: 'country',
  geohistorical: 'monument',
} as const

interface Props {
  selected: CategoryGroup
  onSelect: (group: CategoryGroup) => void
}

/** Which places a challenge is about, all categories of a group together. */
export function GroupChoice({ selected, onSelect }: Props) {
  return (
    <div
      className="modes groups"
      role="radiogroup"
      aria-label={t.playDialog.category}
    >
      {GROUPS.map((group) => (
        <label key={group} className={`mode ${group}-colors`}>
          <input
            type="radio"
            name="Group"
            checked={selected === group}
            onChange={() => onSelect(group)}
            aria-labelledby={`group-${group}`}
            aria-describedby={`group-${group}-categories`}
          />
          <CategoryIcon name={GROUP_ICONS[group]} />
          <strong id={`group-${group}`}>{t.groups[group]}</strong>
          <small id={`group-${group}-categories`}>
            {CATEGORY_GROUPS[group].map((c) => t.categories[c]).join(' · ')}
          </small>
        </label>
      ))}
    </div>
  )
}
