const KEY = 'seen'
/** More than there are places, so in practice nothing is forgotten. */
const MAX = 2000

/** Ids of the places this player has been shown, the latest last. */
export function getSeen(): string[] {
  try {
    const seen: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(seen) ? seen : []
  } catch {
    return []
  }
}

export function addSeen(id: string) {
  const seen = [...getSeen().filter((other) => other !== id), id]
  localStorage.setItem(KEY, JSON.stringify(seen.slice(-MAX)))
}
