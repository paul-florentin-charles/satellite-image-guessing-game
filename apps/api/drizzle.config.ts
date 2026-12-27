import { defineConfig } from 'drizzle-kit'

// For: npm run migration
export default defineConfig({
  dialect: 'postgresql',
  schema: './src/db/schema.ts',
  out: './migrations',
  casing: 'snake_case',
})
