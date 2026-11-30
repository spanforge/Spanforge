import { spawn, spawnSync } from 'node:child_process'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { randomBytes } from 'node:crypto'
import { setTimeout as delay } from 'node:timers/promises'

const env = { ...process.env, SPANFORGE_PUBLIC_CHECK: '1', NEXT_TELEMETRY_DISABLED: '1' }
for (const key of ['VERCEL_ENV','SPANFORGE_EDITORIAL_PREVIEW','SPANFORGE_LOCAL_PREVIEW','SPANFORGE_PUBLISH_APPROVED','SPANFORGE_PREVIEW_PASSWORD']) delete env[key]
const command = 'node_modules/next/dist/bin/next'
const build = spawnSync(process.execPath, [command, 'build'], { env, stdio: 'inherit' })
if (build.status !== 0) process.exit(1)
const check = spawnSync(process.execPath, ['scripts/check-output.mjs'], { env, stdio: 'inherit' })
if (check.status !== 0) process.exit(1)

async function run(port, serverEnv, checks) {
  const origin = 'http://localhost:' + port
  const server = spawn(process.execPath, [command, 'start', '--hostname', 'localhost', '--port', String(port)], {
    env: serverEnv, stdio: 'ignore', windowsHide: true,
  })
  try {
    for (let attempt = 0; attempt < 40; attempt++) {
      const response = await fetch(origin).catch(() => null)
      if (response) break
      if (server.exitCode !== null || attempt === 39) throw Error('Test server did not start on ' + port)
      await delay(250)
    }
    await checks(origin)
  } finally {
    server.kill()
  }
}

const approved = JSON.parse(fs.readFileSync('content/editorial-decisions.json', 'utf8'))
await run(3003, env, async origin => {
  const unavailable = ['/knowledge/risks/synthetic-incident','/template-preview/risk-profile','/pricing']
  if (!approved.length) unavailable.push('/knowledge/regulations/eu-ai-act','/learn/ai-governance-practitioner',
    '/downloads/ai-inventory.csv','/knowledge/glossary')
  for (const path of unavailable) {
    assert.equal((await fetch(origin + path)).status, 404, path)
  }
  const search = await (await fetch(origin + '/search')).text()
  assert.doesNotMatch(search, /Synthetic editorial incident/)
  if (!approved.length) assert.doesNotMatch(search, /Human oversight checklist|EU AI Act/)
  const sitemap = await (await fetch(origin + '/sitemap.xml')).text()
  assert.doesNotMatch(sitemap, /\/search|\/saved|synthetic/)
  if (!approved.length) assert.doesNotMatch(sitemap, /eu-ai-act/)
  const home = await fetch(origin)
  const html = await home.text()
  assert.match(html, /rel="canonical" href="https:\/\/www\.getspanforge\.com\/?"/)
  assert.match(html, /property="og:title"/)
  assert.match(html, /application\/ld\+json/)
  assert.match(home.headers.get('content-security-policy'), /frame-ancestors 'none'/)
  assert.equal(home.headers.get('x-robots-tag'), 'noindex, nofollow')
})
const password = randomBytes(24).toString('base64url')
await run(3004, { ...env, VERCEL_ENV: 'preview', SPANFORGE_PREVIEW_PASSWORD: password, SPANFORGE_PREVIEW_USER: 'editor' }, async origin => {
  assert.equal((await fetch(origin)).status, 401)
  const response = await fetch(origin, { headers: { Authorization: 'Basic ' + Buffer.from('editor:' + password).toString('base64') } })
  assert.equal(response.status, 200)
  assert.match(response.headers.get('cache-control'), /no-store/)
  assert.equal(response.headers.get('x-robots-tag'), 'noindex, nofollow')
})
console.log('Public build excludes unapproved routes, downloads, index entries and sitemap entries. The hosted-preview access mode rejected anonymous requests and accepted the test credential on loopback.')
