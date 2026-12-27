import type {
  Coordinates,
  GameOptions,
  GameStart,
  PastGame,
  RoundResult,
} from '@game/core'

async function post(url: string, body?: unknown): Promise<Response> {
  const response = await fetch(url, {
    method: 'POST',
    ...(body !== undefined && {
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    }),
  })
  if (!response.ok) throw new Error(`Request failed (${response.status})`)
  return response
}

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
