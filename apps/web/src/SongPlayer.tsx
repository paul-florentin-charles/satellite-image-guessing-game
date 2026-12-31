import { useEffect, useRef, useState } from 'react'
import { t } from './language.ts'
import { useMuted } from './sounds.ts'

/** Those parts of Spotify's own script that we use. */
interface Controller {
  loadUri: (uri: string) => void
  play: () => void
  pause: () => void
  destroy: () => void
  addListener: (event: 'ready', listener: () => void) => void
}

interface SpotifyApi {
  createController: (
    element: HTMLElement,
    options: { width: string; height: number },
    onCreated: (controller: Controller) => void,
  ) => void
}

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: SpotifyApi) => void
  }
}

const SCRIPT = 'https://open.spotify.com/embed/iframe-api/v1'
/** Silence until then is fine. After that, other music fills in. */
const PATIENCE_MS = 5_000
/** Its server is not always there at once. */
const RETRY_MS = 3_000
const TRIES = 5

let api: Promise<SpotifyApi> | undefined

/** Only for stories with songs: until then, Spotify learns of nobody. */
function loadApi() {
  api ??= new Promise<SpotifyApi>((resolve) => {
    window.onSpotifyIframeApiReady = resolve
    function load(triesLeft: number) {
      const script = document.createElement('script')
      script.src = SCRIPT
      script.onerror = () => {
        script.remove()
        if (triesLeft > 0) setTimeout(load, RETRY_MS, triesLeft - 1)
        // The next story tries again.
        else api = undefined
      }
      document.head.append(script)
    }
    load(TRIES - 1)
  })
  return api
}

interface Props {
  /** On Spotify. */
  track: string
  /** It is not there after a while, or it is after all. */
  onMissing: (missing: boolean) => void
}

/**
 * Spotify's own player. It starts by itself where the browser lets it, plays
 * whole songs for those who are signed in there, and parts of them for others.
 */
export function SongPlayer({ track, onMissing }: Props) {
  const container = useRef<HTMLDivElement>(null)
  const [controller, setController] = useState<Controller>()
  /** The track that is there. Until then it stays hidden, errors as well. */
  const [ready, setReady] = useState<string>()
  const title = t.scenario.player
  const muted = useMuted()
  const wanted = useRef(track)
  wanted.current = track
  const visible = ready === track
  const readyNow = useRef(ready)
  readyNow.current = ready

  useEffect(() => {
    let left = false
    let created: Controller | undefined
    // It puts its frame in the place of this element.
    const place = document.createElement('div')
    container.current?.append(place)
    loadApi().then((spotify) => {
      if (left) return
      const options = { width: '100%', height: 80 }
      spotify.createController(place, options, (made) => {
        created = made
        if (left) return made.destroy()
        made.addListener('ready', () => setReady(wanted.current))
        setController(made)
      })
    })
    return () => {
      left = true
      created?.destroy()
    }
  }, [])

  // It has no name of its own for screen readers.
  useEffect(() => {
    if (!controller) return
    container.current?.querySelector('iframe')?.setAttribute('title', title)
  }, [controller, title])

  useEffect(() => {
    if (!controller) return
    const load = () => controller.loadUri(`spotify:track:${track}`)
    load()
    let tries = 1
    const retry = setInterval(() => {
      if (readyNow.current === track || tries === TRIES) {
        clearInterval(retry)
      } else {
        tries += 1
        load()
      }
    }, PATIENCE_MS)
    return () => clearInterval(retry)
  }, [controller, track])

  const report = useRef(onMissing)
  report.current = onMissing
  // biome-ignore lint/correctness/useExhaustiveDependencies: each track gets its time
  useEffect(() => {
    if (visible) return report.current(false)
    const patience = setTimeout(() => report.current(true), PATIENCE_MS)
    return () => clearTimeout(patience)
  }, [visible, track])

  useEffect(() => {
    if (!controller || !visible) return
    if (muted) controller.pause()
    else controller.play()
  }, [controller, visible, muted])

  return (
    <div
      ref={container}
      className={visible ? 'song-player' : 'song-player waiting'}
    />
  )
}
