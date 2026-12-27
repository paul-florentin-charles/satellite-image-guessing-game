// @vitest-environment jsdom
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { createGame, sendGuess } from './api.ts'

const fetchMock = vi.fn()

beforeEach(() => {
  localStorage.clear()
  vi.stubGlobal('fetch', fetchMock)
})
afterEach(() => vi.unstubAllGlobals())

const reply = (body: unknown) =>
  fetchMock.mockResolvedValueOnce(new Response(JSON.stringify(body)))
const lastBody = () => JSON.parse(fetchMock.mock.lastCall?.[1].body)

test('new games are told which places were already revealed', async () => {
  reply({})
  await createGame({ category: 'city' })
  expect(lastBody()).toEqual({ category: 'city', seen: [] })
  for (const id of ['city-a', 'city-b', 'city-a']) {
    reply({ answer: { id } })
    await sendGuess('game', 0, undefined)
  }
  reply({})
  await createGame({})
  expect(lastBody()).toEqual({ seen: ['city-b', 'city-a'] })
})

test('each mode remembers its own places', async () => {
  reply({ answer: { id: 'city-a', shape: {} } })
  await sendGuess('game', 0, undefined)
  reply({})
  await createGame({})
  expect(lastBody()).toEqual({ seen: [] })
  reply({})
  await createGame({ mode: 'find' })
  expect(lastBody()).toEqual({ mode: 'find', seen: ['city-a'] })
})

test('a damaged list does not prevent playing', async () => {
  localStorage.setItem('seen', '{oops')
  reply({})
  await createGame({})
  expect(lastBody()).toEqual({ seen: [] })
})
