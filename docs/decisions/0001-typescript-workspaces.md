# 1. One TypeScript repo with three npm workspaces

2026-12-27, accepted

**Decision:** `packages/core`, `apps/api` and `apps/web` in one repo. Node 24 runs the API and core as TypeScript without a build step.

**Why:** client and server share types and game logic in one language. Separate services would add work without a benefit at this size.

**Consequence:** Node 24 or later is required, and TypeScript features that need compiling (such as enums) are off.
