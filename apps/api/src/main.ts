import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { createApp } from './app.ts'
import { openDatabase } from './db/database.ts'

const envFile = fileURLToPath(new URL('../.env', import.meta.url))
if (existsSync(envFile)) process.loadEnvFile(envFile)

const port = Number(process.env.PORT || 3001)
const folder =
  process.env.DATA_FOLDER || fileURLToPath(new URL('../data', import.meta.url))

const { db, close } = await openDatabase(folder)
const { GOOGLE_CLIENT_ID: clientId, GOOGLE_CLIENT_SECRET: clientSecret } =
  process.env
const google = clientId && clientSecret ? { clientId, clientSecret } : undefined
if (!google) console.log('No Google sign-in: see apps/api/.env.example')

const app = createApp({ db, google })
const address = await app.listen({ port, host: '127.0.0.1' })
console.log(`API listening on ${address}`)

for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.once(signal, async () => {
    await app.close()
    await close()
    process.exit()
  })
}
