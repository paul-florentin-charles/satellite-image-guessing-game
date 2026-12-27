import { createApp } from './app.ts'

const port = Number(process.env.PORT ?? 3001)
const address = await createApp().listen({ port, host: '127.0.0.1' })
console.log(`API listening on ${address}`)
