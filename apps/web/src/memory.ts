/** What this browser remembers. Nothing here matters for scores. */
const LEARNED_KEY = 'learned-places'
const LEARNED_LENGTH = 500

/** The latest last, so that lessons bring new places first. */
export const learnedPlaces = (): string[] =>
  (localStorage.getItem(LEARNED_KEY) ?? '').split(',').filter(Boolean)

export function rememberLearned(ids: string[]) {
  const others = learnedPlaces().filter((id) => !ids.includes(id))
  localStorage.setItem(
    LEARNED_KEY,
    [...others, ...ids].slice(-LEARNED_LENGTH).join(','),
  )
}
