import { files } from './own-music-files.ts'

export interface Song {
  url: string
  /** Empty if the file has no more than the name of the sound. */
  title: string
}

/** By the sound they replace: "sunshine-oakland - Any title.mp3". */
export function songsIn(files: Record<string, string>): Map<string, Song> {
  const songs = new Map<string, Song>()
  for (const [path, url] of Object.entries(files)) {
    const file = path.replace(/^.*\//, '').replace(/\.[^.]*$/, '')
    const [, name, title = ''] =
      /^(\S+)(?:\s+(?:[-–]\s+)?(.*))?$/.exec(file) ?? []
    if (name) songs.set(name.toLowerCase(), { url, title: title.trim() })
  }
  return songs
}

const songs = songsIn(files)
const urls = new Set([...songs.values()].map((song) => song.url))

/** The song that whoever runs the game has put in place of this sound. */
export const ownSong = (name: string) => songs.get(name)

export const isOwnSong = (url: string) => urls.has(url)
