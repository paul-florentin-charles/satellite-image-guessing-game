import { expect, test } from 'vitest'
import { songsIn } from './own-music.ts'

test('own songs are found by the start of their name', () => {
  const songs = songsIn({
    '../own-music/tale-near - A song, part 2.5.mp3': '/a',
    '../own-music/Tale-Far My song.flac': '/b',
    '../own-music/tale-ending.mp3': '/c',
  })
  expect(songs.get('tale-near')).toEqual({
    url: '/a',
    title: 'A song, part 2.5',
  })
  expect(songs.get('tale-far')).toEqual({ url: '/b', title: 'My song' })
  expect(songs.get('tale-ending')).toEqual({ url: '/c', title: '' })
})
