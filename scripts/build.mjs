// Builds all three apps and merges them into ./dist:
//   /          gateway   (apps/gateway)
//   /hardware  hardware  (apps/hardware)
//   /software  software  (apps/services)
import { spawnSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(root, 'dist')
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm'

const apps = [
  { dir: 'apps/gateway', target: '' },
  { dir: 'apps/hardware', target: 'hardware' },
  { dir: 'apps/services', target: 'software' },
]

const run = (args, cwd) => {
  const r = spawnSync(npm, args, { cwd, stdio: 'inherit', shell: process.platform === 'win32' })
  if (r.status !== 0) process.exit(r.status ?? 1)
}

rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })

for (const app of apps) {
  const cwd = join(root, app.dir)
  console.log(`\n=== ${app.dir} ===`)
  // Install only when node_modules is missing (always true on a fresh CI checkout).
  if (!existsSync(join(cwd, 'node_modules'))) run(['ci'], cwd)
  run(['run', 'build'], cwd)
  cpSync(join(cwd, 'dist'), join(out, app.target), { recursive: true })
}

console.log('\nBuilt ->', out)
