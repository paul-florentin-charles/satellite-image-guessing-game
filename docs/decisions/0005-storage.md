# 5. Games in memory now, SQLite when scores are saved

**Replaced by decision 9.**

2026-12-27, accepted

**Decision:** active games live in the API's memory for two hours. Use SQLite when we first need to keep something, such as scores. Move to Postgres only if accounts or multiplayer need it.

**Why:** nothing needs to outlive a game yet.

**Consequence:** restarting the API ends active games, and only one API process can run.
