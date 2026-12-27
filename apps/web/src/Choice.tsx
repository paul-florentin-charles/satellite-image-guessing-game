import type { ReactNode } from 'react'

interface ChoiceProps<T> {
  title: string
  choices: (readonly [value: T, label: string, icon?: ReactNode])[]
  selected: T
  onSelect: (value: T) => void
}

/** Radio buttons in a titled box. */
export function Choice<T>({
  title,
  choices,
  selected,
  onSelect,
}: ChoiceProps<T>) {
  return (
    <fieldset>
      <legend>{title}</legend>
      {choices.map(([value, label, icon]) => (
        <label key={label}>
          <input
            type="radio"
            name={title}
            checked={selected === value}
            onChange={() => onSelect(value)}
          />
          {icon}
          {label}
        </label>
      ))}
    </fieldset>
  )
}
