import type {
  Coordinates,
  Difficulty,
  GameMode,
  GameOptions,
  GameStart,
  LeaderboardEntry,
  LeaderboardPeriod,
  LessonRequest,
  Me,
  PastGame,
  ProfileChanges,
  Progress,
  RevealedPlace,
  RoundResult,
  RoundStart,
} from '@game/core'

async function send(
  method: 'POST' | 'PATCH' | 'DELETE',
  url: string,
  body?: unknown,
): Promise<Response> {
  const response = await fetch(url, {
    method,
    ...(body !== undefined && {
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    }),
  })
  if (!response.ok) throw new Error(`Request failed (${response.status})`)
  return response
}

const post = (url: string, body?: unknown) => send('POST', url, body)

export async function createGame(options: GameOptions): Promise<GameStart> {
  images.clear()
  return (await post('/api/games', options)).json()
}

/** Starts the server's clock for this round, and tells what it asks. */
export async function startRound(
  gameId: string,
  round: number,
): Promise<RoundStart> {
  return (await post(`/api/games/${gameId}/rounds/${round}/start`)).json()
}

export async function sendGuess(
  gameId: string,
  round: number,
  guess: Coordinates | undefined,
): Promise<RoundResult> {
  const url = `/api/games/${gameId}/rounds/${round}/guess`
  return (await post(url, { guess })).json()
}

/** Finished games of this player, the latest first. */
export async function fetchHistory(): Promise<PastGame[]> {
  const response = await fetch('/api/history')
  if (!response.ok) throw new Error(`Request failed (${response.status})`)
  return response.json()
}

/** Achievements and statistics of this player. */
export async function fetchProgress(): Promise<Progress> {
  const response = await fetch('/api/progress')
  if (!response.ok) throw new Error(`Request failed (${response.status})`)
  return response.json()
}

export async function fetchMe(): Promise<Me> {
  const response = await fetch('/api/me')
  if (!response.ok) throw new Error(`Request failed (${response.status})`)
  return response.json()
}

/** Leaves for Google, which sends the player back here. */
export async function signIn() {
  const { url } = await (await post('/api/sign-in')).json()
  window.location.assign(url)
}

export async function signOut() {
  await post('/api/sign-out')
}

/** Returns the player as saved. */
export async function saveProfile(changes: ProfileChanges): Promise<Me> {
  return (await send('PATCH', '/api/me', changes)).json()
}

/** The best first. The player's own entry is always there, if any. */
export async function fetchLeaderboard(
  mode: GameMode,
  difficulty: Difficulty,
  period: LeaderboardPeriod,
): Promise<LeaderboardEntry[]> {
  const query = new URLSearchParams({ mode, difficulty, period })
  const response = await fetch(`/api/leaderboard?${query}`)
  if (!response.ok) throw new Error(`Request failed (${response.status})`)
  return response.json()
}

export async function fetchLesson(
  request: LessonRequest,
): Promise<RevealedPlace[]> {
  return (await post('/api/lessons', request)).json()
}

export async function fetchPlaces(ids: string[]): Promise<RevealedPlace[]> {
  const response = await fetch(
    `/api/places?${new URLSearchParams({ ids: ids.join(',') })}`,
  )
  if (!response.ok) throw new Error(`Request failed (${response.status})`)
  return response.json()
}

export async function deleteAccount() {
  await send('DELETE', '/api/me')
}

export interface Preview {
  text: string
  /** A few words, such as "Capital of France". */
  description?: string | undefined
  imageUrl: string | undefined
}

const previews = new Map<string, Promise<Preview>>()

/** The start of a Wikipedia article. Only for places already revealed. */
export function fetchPreview(article: string): Promise<Preview> {
  const preview = previews.get(article) ?? downloadPreview(article)
  previews.set(article, preview)
  // So that it can be tried again.
  preview.catch(() => previews.delete(article))
  return preview
}

async function downloadPreview(article: string): Promise<Preview> {
  const response = await fetch(
    `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(article)}`,
  )
  if (!response.ok) throw new Error(`Request failed (${response.status})`)
  const { extract, description, thumbnail } = await response.json()
  return { text: extract, description, imageUrl: thumbnail?.source }
}

/** The encrypted images of this game, by address. */
const images = new Map<string, Promise<ArrayBuffer>>()

async function download(url: string) {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`Request failed (${response.status})`)
  return response.arrayBuffer()
}

/** Resolves once the image is downloaded. It cannot be seen without its key. */
export async function preloadImage(url: string): Promise<ArrayBuffer> {
  const image = images.get(url) ?? download(url)
  images.set(url, image)
  // So that it can be tried again.
  image.catch(() => images.delete(url))
  return image
}

/** Decrypts an image. Returns an address to show, ready to paint. */
export async function openImage(url: string, key: string): Promise<string> {
  const data = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: new Uint8Array(12) },
    await crypto.subtle.importKey(
      'raw',
      Uint8Array.from(atob(key), (c) => c.charCodeAt(0)),
      'AES-GCM',
      false,
      ['decrypt'],
    ),
    await preloadImage(url),
  )
  const image = new Image()
  image.src = URL.createObjectURL(new Blob([data], { type: 'image/jpeg' }))
  await image.decode()
  return image.src
}

/** Frees the memory of an image that is no longer shown. */
export const closeImage = (address: string) => URL.revokeObjectURL(address)
