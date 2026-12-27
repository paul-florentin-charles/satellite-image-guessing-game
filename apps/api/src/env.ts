import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

/** Reads the settings in apps/api/.env, if there are any. */
export function loadEnv() {
  const file = fileURLToPath(new URL('../.env', import.meta.url))
  if (existsSync(file)) process.loadEnvFile(file)
}
