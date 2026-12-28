import { CATEGORY_GROUPS, type Category, type CategoryGroup } from '@game/core'
import { CategoryIcon } from './CategoryIcon.tsx'
import { Chip } from './Choice.tsx'
import { categoryLabel } from './labels.ts'
import { t } from './language.ts'

const GROUPS = Object.entries(CATEGORY_GROUPS) as [
  CategoryGroup,
  readonly Category[],
][]

interface Props {
  /** Undefined for a mix of everything. */
  selected: Category | undefined
  onSelect: (category: Category | undefined) => void
}

export function CategoryChoice({ selected, onSelect }: Props) {
  const chip = (category: Category | undefined) => (
    <Chip
      key={category ?? 'mix'}
      name="Category"
      label={categoryLabel(category)}
      icon={<CategoryIcon name={category ?? 'mix'} />}
      checked={selected === category}
      onSelect={() => onSelect(category)}
    />
  )
  return (
    <div
      className="categories"
      role="radiogroup"
      aria-label={t.playDialog.category}
    >
      <div className="category-mix">
        {chip(undefined)}
        <small className="choice-help">{t.playDialog.mixHelp}</small>
      </div>
      {GROUPS.map(([group, categories]) => (
        <fieldset key={group} className="category-group">
          <legend>{t.groups[group]}</legend>
          {categories.map(chip)}
        </fieldset>
      ))}
    </div>
  )
}
