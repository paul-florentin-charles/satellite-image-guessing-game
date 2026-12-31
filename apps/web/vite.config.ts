import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/**
 * Songs in own-music belong to others, and may only be played on the computer
 * of whoever bought them. So they never get into a build.
 */
const withoutOwnMusic: Plugin = {
  name: 'without-own-music',
  apply: 'build',
  enforce: 'pre',
  load(id) {
    return id.endsWith('/own-music-files.ts')
      ? 'export const files = {}'
      : undefined
  },
}

export default defineConfig({
  plugins: [react(), withoutOwnMusic],
  server: { proxy: { '/api': 'http://127.0.0.1:3001' } },
})
