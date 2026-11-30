import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const directory = path.resolve('docs/final-qa/screenshots')
const origin = 'http://localhost:' + (process.env.SPANFORGE_QA_PORT || '3001')
const routes = [['home', '/'], ['guide', '/knowledge/regulations/eu-ai-act']]
const browser = await chromium.launch()
fs.mkdirSync(directory, { recursive: true })
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' })
  for (const width of [1440, 768, 640, 320]) {
    await page.setViewportSize({ width, height: 950 })
    for (const [name, route] of routes) {
      await page.goto(origin + route)
      await page.evaluate(() => document.fonts.ready)
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), route + ' overflow at ' + width)
      if (width !== 640) await page.screenshot({ path: path.join(directory, name + '-' + width + '.png'), fullPage: name === 'home' })
    }
  }
  console.log('Captured desktop, tablet and 320 px screenshots. Checked home and guide at 640 and 320 px for zoom-equivalent reflow.')
} finally {
  await browser.close()
}
