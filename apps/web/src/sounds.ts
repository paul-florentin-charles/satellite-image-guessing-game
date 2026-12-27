/** A note: pitch in Hz, then start and length in seconds. */
type Note = [frequency: number, start: number, length: number]

/** Generated in the browser, so there are no files to load or license. */
const SOUNDS = {
  click: [[520, 0, 0.05]],
  start: [
    [440, 0, 0.1],
    [660, 0.1, 0.16],
  ],
  pin: [
    [620, 0, 0.05],
    [930, 0.04, 0.08],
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

/** Remembered for the next visit. */
export function setMuted(value: boolean) {
  muted = value
  localStorage.setItem(MUTED_KEY, String(value))
  // Also cuts off a sound that is still playing.
  if (value) context?.suspend()
}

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
