import { spawnSync } from 'node:child_process'
import path from 'node:path'

const action = process.argv[2]
const port = process.argv[3] || '3001'
if (!['build', 'start', 'dev'].includes(action) || !/^\d{4,5}$/.test(port)) {
  console.error('Use preview.mjs build, start or dev with an optional port.')
  process.exit(2)
}

const env = { ...process.env, SPANFORGE_EDITORIAL_PREVIEW: '1', SPANFORGE_LOCAL_PREVIEW: '1', NEXT_TELEMETRY_DISABLED: '1' }
delete env.VERCEL_ENV
const cli = path.resolve('node_modules/next/dist/bin/next')
const args = [cli, action, ...(action === 'build' ? [] : ['--hostname', 'localhost', '--port', port])]
const result = spawnSync(process.execPath, args, { stdio: 'inherit', env })
if (result.status !== 0) process.exit(result.status || 1)
if (action === 'build') {
  const check = spawnSync(process.execPath, ['scripts/check-output.mjs'], { stdio: 'inherit', env })
  process.exit(check.status || 0)
}
