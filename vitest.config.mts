import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    include: ['{packages,apps}/*/src/**/*.test.{ts,tsx}'],
    // Whole screens are tested, which takes seconds on a busy computer.
    testTimeout: 15_000,
  },
})
