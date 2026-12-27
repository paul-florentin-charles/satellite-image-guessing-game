// Stop: Claude may not finish while typecheck, lint or tests fail.
import { exec } from 'node:child_process'
import { readFileSync } from 'node:fs'

// Already sent back once this turn: let Claude stop and report the failure.
if (JSON.parse(readFileSync(0, 'utf8')).stop_hook_active) process.exit(0)

const cwd = process.env.CLAUDE_PROJECT_DIR ?? process.cwd()
const run = (script) =>
  new Promise((resolve) => {
    exec(`npm run --silent ${script}`, { cwd }, (error, stdout, stderr) =>
      resolve(error && `${script} failed:\n${(stdout + stderr).slice(-4000)}`),
    )
  })

const results = await Promise.all(['typecheck', 'lint', 'test'].map(run))
const failures = results.filter(Boolean)
if (failures.length > 0) {
  process.stderr.write(failures.join('\n\n'))
  process.exitCode = 2
}
