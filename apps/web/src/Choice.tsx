import type { ReactNode } from 'react'

interface ChoiceProps<T> {
  title: string
  choices: (readonly [value: T, label: string, icon?: ReactNode])[]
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
      {choices.map(([value, label, icon]) => (
        <label key={label} className="chip">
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
      {help && <small className="choice-help">{help}</small>}
    </fieldset>
  )
}
