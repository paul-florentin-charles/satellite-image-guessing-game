import type { Language, Note } from '@game/core'
import type { NoteData, ScenarioTexts } from './scenario.ts'

const escaped = (term: string) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** Whole words only. */
const firstIn = (text: string, term: string) =>
  text.search(
    new RegExp(`(?<![\\p{L}\\d])${escaped(term)}(?![\\p{L}\\d])`, 'u'),
  )

/**
 * Puts the numbers of the notes into the texts, each where its subject is
 * mentioned first. Not into hints, which not every player sees.
 */
export function withNotes(
  { intro, ending, stops }: ScenarioTexts,
  data: NoteData[],
  language: Language,
) {
  const notes: Note[] = []
  let left = data

  function add(text: string) {
    const found = left
      .map((note) => ({ note, at: firstIn(text, note.texts[language].term) }))
      .filter(({ at }) => at >= 0)
      .sort((a, b) => a.at - b.at)
    left = left.filter((note) => !found.some((f) => f.note === note))
    let result = ''
    let done = 0
    for (const { note, at } of found) {
      const { term, text: about, title = term } = note.texts[language]
      const article = note.articles[language]
      notes.push({
        title,
        text: about,
        article: article ?? note.articles.en,
        articleLanguage: article ? language : 'en',
      })
      const end = at + term.length
      result += `${text.slice(done, end)}[^${notes.length}]`
      done = end
    }
    return result + text.slice(done)
  }

  // In the order in which they are read.
  const numbered = {
    intro: intro.map(add),
    stops: Object.fromEntries(
      Object.entries(stops).map(([key, stop]) => {
        const story = stop.story.map(add)
        const quest = add(stop.quest)
        const outcome = stop.outcome.map(add)
        const place = add(stop.place)
        return [key, { ...stop, story, quest, outcome, place }]
      }),
    ),
    ending: ending.map(add),
  }
  const missing = left.map((note) => note.texts[language].term)
  if (missing.length > 0) {
    throw new Error(`Not in the ${language} story: ${missing.join(', ')}`)
  }
  return { ...numbered, notes }
}
