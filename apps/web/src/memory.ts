/** What this browser remembers. Nothing here matters for scores. */
const TUTORIAL_KEY = 'tutorial-seen'
const LEARNED_KEY = 'learned-places'
const LEARNED_LENGTH = 500
const COMPLETED_KEY = 'completed-scenarios'

export const hasSeenTutorial = () =>
  localStorage.getItem(TUTORIAL_KEY) === 'true'

export const rememberTutorial = () => localStorage.setItem(TUTORIAL_KEY, 'true')

/** Ids of the scenarios followed to their end, however well. */
export const completedScenarios = (): string[] =>
  (localStorage.getItem(COMPLETED_KEY) ?? '').split(',').filter(Boolean)

export const rememberCompleted = (id: string) =>
  localStorage.setItem(
    COMPLETED_KEY,
    [...new Set([...completedScenarios(), id])].join(','),
  )

/** The latest last, so that lessons bring new places first. */
export const learnedPlaces = (): string[] =>
  (localStorage.getItem(LEARNED_KEY) ?? '').split(',').filter(Boolean)

/** What counts as progress. The tutorial stays seen. */
export function forgetProgress() {
  localStorage.removeItem(LEARNED_KEY)
  localStorage.removeItem(COMPLETED_KEY)
}

export function rememberLearned(ids: string[]) {
  const others = learnedPlaces().filter((id) => !ids.includes(id))
  localStorage.setItem(
    LEARNED_KEY,
    [...others, ...ids].slice(-LEARNED_LENGTH).join(','),
  )
}
