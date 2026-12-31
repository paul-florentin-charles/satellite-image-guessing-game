/**
 * The address of each file in apps/web/own-music. A build for others gets an
 * empty list instead: see vite.config.ts.
 */
export const files: Record<string, string> = import.meta.glob(
  '../own-music/*.{mp3,m4a,aac,ogg,opus,flac,wav,MP3,M4A,FLAC,WAV}',
  { eager: true, query: '?url', import: 'default' },
)
