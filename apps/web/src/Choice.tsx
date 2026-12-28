import type { ReactNode } from 'react'

interface ChipProps {
  /** Shared by the choices that exclude each other. */
  name: string
  label: string
  icon?: ReactNode
  checked: boolean
  /** Stands for many choices, so it stands out from them. */
  broad?: boolean
  onSelect: () => void
}

/** A radio button that looks like a chip. */
export function Chip(props: ChipProps) {
  const { name, label, icon, checked, broad, onSelect } = props
  return (
    <label className={broad ? 'chip broad' : 'chip'}>
      <input type="radio" name={name} checked={checked} onChange={onSelect} />
      {icon}
      {label}
    </label>
  )
}

interface ChoiceProps<T> {
  title: string
  choices: (readonly [value: T, label: string])[]
  selected: T
  onSelect: (value: T) => void
  /** What the selected one means. */
  help?: string
}

/** Radio buttons in a titled box. */
export function Choice<T>({
  title,
  choices,
  selected,
  onSelect,
  help,
}: ChoiceProps<T>) {
  return (
    <fieldset>
      <legend>{title}</legend>
      {choices.map(([value, label]) => (
        <Chip
          key={label}
          name={title}
          label={label}
          checked={selected === value}
          onSelect={() => onSelect(value)}
        />
      ))}
      {help && <small className="choice-help">{help}</small>}
    </fieldset>
  )
}
