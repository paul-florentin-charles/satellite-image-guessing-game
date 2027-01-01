import { useSyncExternalStore } from 'react'
import { isOwnSong } from './own-music.ts'

/** A note: pitch in Hz, then start and length in seconds. */
type Note = [frequency: number, start: number, length: number]

/** Generated in the browser, so there are no files to load or license. */
const SOUNDS = {
  click: [[520, 0, 0.05]],
  start: [
    [440, 0, 0.1],
    [660, 0.1, 0.16],
  ],
  tick: [[1000, 0, 0.07]],
  timeUp: [
    [440, 0, 0.16],
    [330, 0.16, 0.16],
    [220, 0.32, 0.35],
  ],
  far: [
    [330, 0, 0.14],
    [247, 0.14, 0.28],
  ],
  near: [
    [523, 0, 0.1],
    [659, 0.1, 0.2],
  ],
  bullseye: [
    [523, 0, 0.09],
    [659, 0.09, 0.09],
    [784, 0.18, 0.09],
    [1047, 0.27, 0.3],
  ],
  finish: [
    [392, 0, 0.12],
    [523, 0.12, 0.12],
    [659, 0.24, 0.12],
    [784, 0.36, 0.45],
  ],
} satisfies Record<string, Note[]>

const VOLUME = 0.12
const MUTED_KEY = 'muted'

let context: AudioContext | undefined
let muted = localStorage.getItem(MUTED_KEY) === 'true'

export const isMuted = () => muted

const listeners = new Set<() => void>()

/** Renders again when it changes. */
export const useMuted = () =>
  useSyncExternalStore((listener) => {
    listeners.add(listener)
    return () => listeners.delete(listener)
  }, isMuted)

/** Remembered for the next visit. */
export function setMuted(value: boolean) {
  muted = value
  localStorage.setItem(MUTED_KEY, String(value))
  // Also cuts off a sound that is still playing.
  if (value) context?.suspend()
  else startBackground()
  for (const listener of listeners) listener()
}

/** Below the other sounds, and below the story. */
const BACKGROUND_VOLUME = 0.55
/** Songs are made much louder than our loops. */
const OWN_SONG_VOLUME = 0.15
const CROSSFADE_SECONDS = 2.5
/** Files hold a bit more on both sides: see tools/scenario-sounds. */
const LOOP_START = 0.1
/** The loop is whole seconds long, and this much of the file is not in it. */
const OUTSIDE_LOOP_SECONDS = 0.25
const JOINT_SECONDS = 0.05

let wanted: string | undefined
let background: { url: string; stop: () => void } | undefined

/** Plays a file again and again, in place of the last one. Fades in and out. */
export function playBackground(url: string | undefined) {
  wanted = url
  startBackground()
}

/** Ahead of time, so that it starts at once. Not for those who mute. */
export function preloadBackground(url: string) {
  if (!muted) fetch(url).catch(() => {})
}

const loopEnd = (buffer: AudioBuffer) =>
  LOOP_START + Math.floor(buffer.duration - OUTSIDE_LOOP_SECONDS)

async function startBackground() {
  if (!wanted) {
    background?.stop()
    background = undefined
    return
  }
  if (muted) return
  context ??= new AudioContext()
  context.resume()
  const url = wanted
  if (background?.url === url) return
  try {
    const response = await fetch(url)
    if (!response.ok) return
    const buffer = await context.decodeAudioData(await response.arrayBuffer())
    const own = isOwnSong(url)
    if (!own) join(buffer)
    // The player may have gone on in the meantime.
    if (wanted !== url || background?.url === url) return
    background?.stop()
    background = { url, stop: loop(context, buffer, own) }
  } catch {
    // The story can be told in silence.
  }
}

/**
 * Compression changes both ends a little differently, which would click. So the
 * last moments of the loop turn into those just before its start.
 */
function join(buffer: AudioBuffer) {
  const at = (seconds: number) => Math.round(seconds * buffer.sampleRate)
  const start = at(LOOP_START)
  const end = at(loopEnd(buffer))
  const length = at(JOINT_SECONDS)
  for (let channel = 0; channel < buffer.numberOfChannels; channel++) {
    const data = buffer.getChannelData(channel)
    for (let i = 1; i <= length; i++) {
      const share = 1 - i / length
      const last = data[end - i] ?? 0
      const before = data[start - i] ?? 0
      data[end - i] = last * (1 - share) + before * share
    }
  }
}

/** Returns how to stop it. A song is repeated from its start to its end. */
function loop(audio: AudioContext, buffer: AudioBuffer, isSong: boolean) {
  const start = isSong ? 0 : LOOP_START
  const source = new AudioBufferSourceNode(audio, {
    buffer,
    loop: true,
    loopStart: start,
    loopEnd: isSong ? buffer.duration : loopEnd(buffer),
  })
  const gain = new GainNode(audio, { gain: 0 })
  source.connect(gain).connect(audio.destination)
  gain.gain.setTargetAtTime(
    isSong ? OWN_SONG_VOLUME : BACKGROUND_VOLUME,
    audio.currentTime,
    CROSSFADE_SECONDS / 3,
  )
  source.start(0, start)
  return () => {
    // Muted: there is nothing to fade, and it must not come back later.
    if (audio.state !== 'running') {
      source.stop()
      gain.disconnect()
      return
    }
    gain.gain.cancelScheduledValues(audio.currentTime)
    gain.gain.setTargetAtTime(0, audio.currentTime, CROSSFADE_SECONDS / 4)
    source.stop(audio.currentTime + CROSSFADE_SECONDS)
  }
}

// Not while the player is in another tab.
document.addEventListener('visibilitychange', () => {
  if (!background || muted) return
  if (document.hidden) context?.suspend()
  else context?.resume()
})

export function playSound(name: keyof typeof SOUNDS) {
  if (muted) return
  // Browsers only allow sound after a click, so not when the page loads.
  context ??= new AudioContext()
  context.resume()
  for (const [frequency, start, length] of SOUNDS[name]) {
    const from = context.currentTime + start
    const oscillator = new OscillatorNode(context, {
      type: 'triangle',
      frequency,
    })
    const gain = new GainNode(context, { gain: 0 })
    // Fading in and out avoids a crackle at both ends.
    gain.gain.setValueAtTime(0, from)
    gain.gain.linearRampToValueAtTime(VOLUME, from + 0.01)
    gain.gain.linearRampToValueAtTime(0, from + length)
    oscillator.connect(gain).connect(context.destination)
    oscillator.start(from)
    oscillator.stop(from + length)
  }
}
