// @vitest-environment jsdom
import { act, cleanup, render } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { SongPlayer } from './SongPlayer.tsx'
import { useMuted } from './sounds.ts'

vi.mock('./sounds.ts')

const controller = {
  loadUri: vi.fn(),
  play: vi.fn(),
  pause: vi.fn(),
  destroy: vi.fn(),
  addListener: vi.fn(),
}
const onMissing = vi.fn()

/** As Spotify does once a song has loaded. */
const songLoads = () =>
  act(() => controller.addListener.mock.calls.at(-1)?.[1]())

async function show(track: string) {
  const view = render(<SongPlayer track={track} onMissing={onMissing} />)
  await act(async () =>
    window.onSpotifyIframeApiReady?.({
      createController: (_element, _options, onCreated) =>
        onCreated(controller),
    }),
  )
  return view
}

beforeEach(() => {
  vi.clearAllMocks()
  vi.useFakeTimers()
  vi.mocked(useMuted).mockReturnValue(false)
})

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

test('the player follows the story and the sound button', async () => {
  const { container, rerender, unmount } = await show('one')
  expect(controller.loadUri).toHaveBeenLastCalledWith('spotify:track:one')
  expect(container.querySelector('.waiting')).not.toBeNull()
  expect(controller.play).not.toHaveBeenCalled()
  songLoads()
  expect(container.querySelector('.waiting')).toBeNull()
  expect(controller.play).toHaveBeenCalledTimes(1)

  rerender(<SongPlayer track="two" onMissing={onMissing} />)
  expect(controller.loadUri).toHaveBeenLastCalledWith('spotify:track:two')
  expect(container.querySelector('.waiting')).not.toBeNull()
  songLoads()
  expect(controller.play).toHaveBeenCalledTimes(2)

  vi.mocked(useMuted).mockReturnValue(true)
  rerender(<SongPlayer track="two" onMissing={onMissing} />)
  expect(controller.pause).toHaveBeenCalledTimes(1)
  expect(controller.loadUri).toHaveBeenCalledTimes(2)
  expect(onMissing).not.toHaveBeenCalledWith(true)

  unmount()
  expect(controller.destroy).toHaveBeenCalled()
})

test('other music fills in until a song loads after all', async () => {
  await show('one')
  act(() => vi.advanceTimersByTime(6_000))
  expect(onMissing).toHaveBeenLastCalledWith(true)
  expect(controller.loadUri).toHaveBeenCalledTimes(2)
  songLoads()
  expect(onMissing).toHaveBeenLastCalledWith(false)
  act(() => vi.advanceTimersByTime(60_000))
  expect(controller.loadUri).toHaveBeenCalledTimes(2)
})
