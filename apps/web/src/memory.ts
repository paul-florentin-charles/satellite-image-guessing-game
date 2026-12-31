import type { Coordinates } from '@game/core'

/** What this browser remembers. Nothing here matters for scores. */
const TUTORIAL_KEY = 'tutorial-seen'
const LEARNED_KEY = 'learned-places'
const LEARNED_LENGTH = 500
const COMPLETED_KEY = 'completed-scenarios'
const REACHED_KEY = 'scenario-answers'
const ABOUT_KEY = 'about-folded'

export const hasSeenTutorial = () =>
  localStorage.getItem(TUTORIAL_KEY) === 'true'

export const rememberTutorial = () => localStorage.setItem(TUTORIAL_KEY, 'true')

/** Whether the text about a revealed place is folded, also the next time. */
export const aboutFolded = () => localStorage.getItem(ABOUT_KEY) === 'true'

export const rememberAboutFolded = (folded: boolean) =>
  localStorage.setItem(ABOUT_KEY, String(folded))

/** Ids of the scenarios followed to their end, however well. */
export const completedScenarios = (): string[] =>
  (localStorage.getItem(COMPLETED_KEY) ?? '').split(',').filter(Boolean)

export const rememberCompleted = (id: string) =>
  localStorage.setItem(
    COMPLETED_KEY,
    [...new Set([...completedScenarios(), id])].join(','),
  )

/** How a stop of a scenario went. */
export interface StopAnswer {
  /** After how many misses. Undefined when the place had to be shown. */
  foundAt?: number | undefined
  nearest: Coordinates
  distanceMeters: number
}

function allAnswers(): Record<string, StopAnswer[] | undefined> {
  try {
    return JSON.parse(localStorage.getItem(REACHED_KEY) ?? '{}')
  } catch {
    return {}
  }
}

/** Those of a scenario that was left, to go on from there. */
export const scenarioAnswers = (id: string): StopAnswer[] =>
  allAnswers()[id] ?? []

export const rememberAnswers = (id: string, answers: StopAnswer[]) =>
  localStorage.setItem(
    REACHED_KEY,
    // An empty list is left out.
    JSON.stringify({
      ...allAnswers(),
      [id]: answers.length > 0 ? answers : undefined,
    }),
  )

/** The latest last, so that lessons bring new places first. */
export const learnedPlaces = (): string[] =>
  (localStorage.getItem(LEARNED_KEY) ?? '').split(',').filter(Boolean)

/** What counts as progress. The tutorial stays seen. */
export function forgetProgress() {
  localStorage.removeItem(LEARNED_KEY)
  localStorage.removeItem(COMPLETED_KEY)
  localStorage.removeItem(REACHED_KEY)
}

export function rememberLearned(ids: string[]) {
  const others = learnedPlaces().filter((id) => !ids.includes(id))
  localStorage.setItem(
    LEARNED_KEY,
    [...others, ...ids].slice(-LEARNED_LENGTH).join(','),
  )
}
