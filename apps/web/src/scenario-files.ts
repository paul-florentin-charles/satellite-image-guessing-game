import { ownSong } from './own-music.ts'

/** Music and sounds: `<scenario>-intro`, the id of a stop, `<scenario>-ending`. */
export const soundUrl = (name: string) =>
  ownSong(name)?.url ?? `/sounds/${name}.mp3`

/** Of a scenario in the list, or of a stop behind its text. */
export const paintingUrl = (id: string) => `/scenarios/${id}.webp`
