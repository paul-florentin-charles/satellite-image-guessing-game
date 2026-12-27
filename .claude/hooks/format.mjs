// PostToolUse: format the file Claude just edited. Lint fixes are left out
// because they would remove an import added just before the code that uses it.
import { spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { relative } from 'node:path'

const root = process.env.CLAUDE_PROJECT_DIR ?? process.cwd()
const file = JSON.parse(readFileSync(0, 'utf8')).tool_input?.file_path
const inProject = file && !/^(\.\.|[a-z]:)/i.test(relative(root, file))

if (inProject && /\.(m?[jt]s|tsx|jsonc?|css)$/.test(file)) {
  const result = spawnSync(
    process.execPath,
    [
      'node_modules/@biomejs/biome/bin/biome',
      'check',
      '--write',
      '--linter-enabled=false',
      '--no-errors-on-unmatched',
      file,
    ],
    { cwd: root, encoding: 'utf8' },
  )
  if (result.status !== 0) {
    process.stderr.write(result.stderr || 'Biome could not run')
    process.exit(2)
  }
}
