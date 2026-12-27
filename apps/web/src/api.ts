import type {
  Coordinates,
  GameOptions,
  GameStart,
  Me,
  PastGame,
  Progress,
  RoundResult,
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
  return (await post('/api/games', options)).json()
}

/** Starts the server's clock for this round. */
export async function startRound(gameId: string, round: number) {
  await post(`/api/games/${gameId}/rounds/${round}/start`)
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

/** Returns the name as saved. */
export async function renamePlayer(name: string): Promise<string> {
  return (await (await send('PATCH', '/api/me', { name })).json()).name
}

export async function deleteAccount() {
  await send('DELETE', '/api/me')
}

export interface Preview {
  text: string
  imageUrl: string | undefined
}

/** The start of a Wikipedia article. Only for places already revealed. */
export async function fetchPreview(article: string): Promise<Preview> {
  const response = await fetch(
    `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(article)}`,
  )
  if (!response.ok) throw new Error(`Request failed (${response.status})`)
  const { extract, thumbnail } = await response.json()
  return { text: extract, imageUrl: thumbnail?.source }
}

/** Resolves once the image is downloaded, decoded and ready to paint. */
export async function preloadImage(url: string) {
  const image = new Image()
  image.src = url
  await image.decode()
}
