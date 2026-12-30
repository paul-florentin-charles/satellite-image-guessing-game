import { setTimeout as sleep } from 'node:timers/promises'

/** The most pages or items one request can ask for. */
export const BATCH = 50
const ATTEMPTS = 5

/** Asks Wikipedia or Wikidata, slowly enough for them. */
export async function get<T>(
  host: string,
  params: Record<string, string>,
  attempt = 1,
): Promise<T> {
  const query = new URLSearchParams({
    format: 'json',
    formatversion: '2',
    ...params,
  })
  const response = await fetch(`https://${host}/w/api.php?${query}`, {
    headers: { 'user-agent': 'node-script/1.0' },
    signal: AbortSignal.timeout(60_000),
  }).catch((error: unknown) => {
    if (attempt >= ATTEMPTS) throw error
  })
  if (!response) {
    console.log(`${host} did not answer`)
    await sleep(10_000)
    return get(host, params, attempt + 1)
  }
  if (response.status === 429 && attempt < ATTEMPTS) {
    const seconds = Number(response.headers.get('retry-after')) || 10
    console.log(`${host} asks to wait ${seconds} s`)
    await sleep(seconds * 1000)
    return get(host, params, attempt + 1)
  }
  if (!response.ok) throw new Error(`${host} answered ${response.status}`)
  // Stay well below the rate limit.
  await sleep(500)
  return (await response.json()) as T
}
