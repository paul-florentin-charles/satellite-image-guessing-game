import type {
  CategoryGroup,
  ChallengeOptions,
  Coordinates,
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
  Scenario,
  ScenarioSummary,
  VersusEntry,
  VersusOptions,
  VersusStart,
} from '@game/core'
import { language } from './language.ts'
import { type Article, articleUrl } from './places.ts'

async function send(
  method: 'GET' | 'POST' | 'PATCH' | 'DELETE',
  url: string,
  body?: unknown,
  signal?: AbortSignal,
): Promise<Response> {
  const response = await fetch(url, {
    method,
    headers: {
      // For the names of places.
      'accept-language': language,
      ...(body !== undefined && { 'content-type': 'application/json' }),
    },
    ...(body !== undefined && { body: JSON.stringify(body) }),
    ...(signal && { signal }),
  })
  if (!response.ok) throw new Error(`Request failed (${response.status})`)
  return response
}

const get = async (url: string) => (await send('GET', url)).json()
const post = (url: string, body?: unknown) => send('POST', url, body)

export async function createGame(options: GameOptions): Promise<GameStart> {
  images.clear()
  return (await post('/api/games', options)).json()
}

/** Its games, in order. */
export async function createChallenge(
  options: ChallengeOptions,
): Promise<GameStart[]> {
  images.clear()
  return (await post('/api/challenges', options)).json()
}

/** Waits for one. Undefined when nobody came for a while: then ask again. */
export async function searchOpponent(
  options: VersusOptions,
  signal: AbortSignal,
): Promise<VersusStart | undefined> {
  images.clear()
  const response = await send('POST', '/api/versus', options, signal)
  return response.status === 204 ? undefined : response.json()
}

/** Sent even while the page closes. Does nothing once the game is over. */
export function leaveVersus(gameId: string) {
  navigator.sendBeacon(`/api/versus/${gameId}/leave`)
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
  return get('/api/history')
}

/** Progress goes with it. */
export async function clearHistory() {
  await send('DELETE', '/api/history')
}

/** Achievements and statistics of this player. */
export async function fetchProgress(): Promise<Progress> {
  return get('/api/progress')
}

export async function fetchMe(): Promise<Me> {
  return get('/api/me')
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
  category: CategoryGroup,
  period: LeaderboardPeriod,
): Promise<LeaderboardEntry[]> {
  const query = new URLSearchParams({ mode, category, period })
  return get(`/api/leaderboard?${query}`)
}

/** The players with the most wins against others. */
export async function fetchVersusLeaderboard(
  mode: GameMode,
  category: CategoryGroup,
  period: LeaderboardPeriod,
): Promise<VersusEntry[]> {
  const query = new URLSearchParams({ mode, category, period })
  return get(`/api/versus/leaderboard?${query}`)
}

export async function fetchLesson(
  request: LessonRequest,
): Promise<RevealedPlace[]> {
  return (await post('/api/lessons', request)).json()
}

/** With the mode, their names are those of the results of a game. */
export async function fetchPlaces(
  ids: string[],
  mode?: GameMode,
): Promise<RevealedPlace[]> {
  const query = { ids: ids.join(','), ...(mode && { mode }) }
  return get(`/api/places?${new URLSearchParams(query)}`)
}

export const fetchScenarios = (): Promise<ScenarioSummary[]> =>
  get('/api/scenarios')

export const fetchScenario = (id: string): Promise<Scenario> =>
  get(`/api/scenarios/${encodeURIComponent(id)}`)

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
export function fetchPreview(place: Article): Promise<Preview> {
  const url = articleUrl(place)
  const preview = previews.get(url) ?? downloadPreview(place)
  previews.set(url, preview)
  // So that it can be tried again.
  preview.catch(() => previews.delete(url))
  return preview
}

async function downloadPreview({
  article,
  articleLanguage,
}: Article): Promise<Preview> {
  const response = await fetch(
    `https://${articleLanguage}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(article)}`,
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
