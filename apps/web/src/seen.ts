import type { GameMode } from '@game/core'

// Knowing a place from its image says nothing about finding it by name, so
// each mode has its own list.
const KEYS: Record<GameMode, string> = { guess: 'seen', find: 'seen-find' }
/** More than there are places, so in practice nothing is forgotten. */
const MAX = 2000

/** Ids of the places this player has been shown, the latest last. */
export function getSeen(mode: GameMode): string[] {
  try {
    const seen: unknown = JSON.parse(localStorage.getItem(KEYS[mode]) ?? '[]')
    return Array.isArray(seen) ? seen : []
  } catch {
    return []
  }
}

export function addSeen(mode: GameMode, id: string) {
  const seen = [...getSeen(mode).filter((other) => other !== id), id]
  localStorage.setItem(KEYS[mode], JSON.stringify(seen.slice(-MAX)))
}
