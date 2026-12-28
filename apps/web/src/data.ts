import { useEffect, useReducer, useRef, useState } from 'react'
import { fetchHistory, fetchProgress } from './api.ts'

/** Something the server knows, which screens show again and again. */
interface Resource<T> {
  key: string
  load: () => Promise<T>
}

export const historyData = { key: 'history', load: fetchHistory }
export const progressData = { key: 'progress', load: fetchProgress }

/** Not asked again within this time, as after pointing at its button. */
const FRESH_MS = 3000

/** The last answers, shown at once while newer ones load. */
const answers = new Map<string, { data: unknown; at: number }>()
const pending = new Map<string, Promise<unknown>>()
let version = 0

/** Asks the server, unless it is already being asked. */
export function reload<T>({ key, load }: Resource<T>): Promise<T> {
  const running = pending.get(key)
  if (running) return running as Promise<T>
  const request = load()
  // Not if it was forgotten in the meantime.
  const isCurrent = () => pending.get(key) === request
  pending.set(key, request)
  request.then(
    (data) => {
      if (!isCurrent()) return
      answers.set(key, { data, at: Date.now() })
      pending.delete(key)
    },
    () => {
      if (isCurrent()) pending.delete(key)
    },
  )
  return request
}

const isFresh = (key: string) =>
  Date.now() - (answers.get(key)?.at ?? 0) < FRESH_MS

/** Gets a head start, when it is likely to be opened next. */
export function prefetch(resource: Resource<unknown>) {
  // A failure shows up when it is opened.
  if (!isFresh(resource.key)) reload(resource).catch(() => {})
}

/** Something about the player changed: ask again, but keep showing it. */
export function outdateData() {
  version++
  pending.clear()
  for (const answer of answers.values()) answer.at = 0
}

/** For another player. */
export function forgetData() {
  outdateData()
  answers.clear()
}

/**
 * Undefined until there is something to show. After a change of key, the data
 * of the previous one stays until the new one is there.
 */
export function useData<T>(resource: Resource<T>) {
  const { key } = resource
  const [, showNew] = useReducer((n: number) => n + 1, 0)
  const [failed, setFailed] = useState(false)
  const last = useRef<T>(undefined)

  // biome-ignore lint/correctness/useExhaustiveDependencies: the key tells what to load, the version when to do it again
  useEffect(() => {
    setFailed(false)
    if (isFresh(key)) return
    let current = true
    reload(resource).then(
      () => current && showNew(),
      () => current && setFailed(true),
    )
    return () => {
      current = false
    }
  }, [key, version])

  const answer = answers.get(key)
  if (answer) last.current = answer.data as T
  return { data: last.current, failed }
}
