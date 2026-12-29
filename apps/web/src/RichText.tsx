import type { Note } from '@game/core'
import { NoteMark } from './NoteMark.tsx'

interface Props {
  children: string
  /** What "[^1]" and so on in the text stand for. */
  notes?: Note[]
}

/** Shows what is between "**" in bold, and the marks of notes. */
export const RichText = ({ children, notes }: Props) =>
  children.split('**').map((part, i) => {
    const text = withMarks(part, notes)
    // biome-ignore lint/suspicious/noArrayIndexKey: the parts of a text never move
    return i % 2 ? <strong key={i}>{text}</strong> : text
  })

function withMarks(text: string, notes: Note[] | undefined) {
  if (!notes) return text
  // Every second part is a number.
  return text.split(/\[\^(\d+)\]/).map((part, i) => {
    const note = i % 2 ? notes[Number(part) - 1] : undefined
    if (!note) return part
    return <NoteMark key={part} number={Number(part)} note={note} />
  })
}
