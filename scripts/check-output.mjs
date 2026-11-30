import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

const directory = process.env.SPANFORGE_PUBLIC_CHECK === '1' ? '.next-public-check' : '.next'
const output = path.join(directory, 'server', 'app')
const manifest = JSON.parse(fs.readFileSync(path.join(directory, 'prerender-manifest.json'), 'utf8'))
const routes = new Set(Object.keys(manifest.routes))
const pages = new Map()
for (const route of routes) {
  assert.ok(!route.startsWith('/template-preview/'), 'Development fixture in static output: ' + route)
  const name = path.join(output, route === '/' ? 'index.html' : route.slice(1) + '.html')
  if (fs.existsSync(name)) pages.set(route, fs.readFileSync(name, 'utf8'))
}

const anchors = new Map()
for (const [route, html] of pages) {
  if (route.startsWith('/_')) continue
  const ids = [...html.matchAll(/(?:<[^>]*?\s)id="([^"]+)"/g)].map(([, id]) => id)
  assert.equal(new Set(ids).size, ids.length, 'Duplicate HTML ID on ' + route)
  anchors.set(route, new Set(ids))
  assert.ok(html.includes('rel="canonical"'), 'Missing canonical on ' + route)
  assert.equal([...html.matchAll(/<h1(?:>|\s)/g)].length, 1, 'Expected one H1 on ' + route)
}

const redirects = JSON.parse(fs.readFileSync(path.join(directory, 'routes-manifest.json'), 'utf8')).redirects
for (const redirect of redirects) {
  if (redirect.internal || !redirect.destination.startsWith('/') || redirect.destination.includes(':')) continue
  assert.ok(routes.has(redirect.destination), 'Unresolved redirect destination ' + redirect.destination)
}
for (const [route, html] of pages) {
  if (route.startsWith('/_')) continue
  for (const [, href] of html.matchAll(/<a(?=\s)[^>]*?\shref="([^"]*)"/g)) {
    if ((!href.startsWith('/') && !href.startsWith('#')) || href.startsWith('//')) continue
    const target = new URL(href.replaceAll('&amp;', '&'), 'https://www.getspanforge.com' + route)
    const asset = path.join('public', target.pathname.slice(1))
    assert.ok(routes.has(target.pathname) || fs.existsSync(asset), route + ' links to missing ' + href)
    if (target.hash && anchors.has(target.pathname)) {
      assert.ok(anchors.get(target.pathname).has(decodeURIComponent(target.hash.slice(1))), route + ' links to missing anchor ' + href)
    }
  }
}
const downloads = [...routes].filter(route => route.startsWith('/downloads/'))
for (const route of downloads) {
  const name = path.join(output, route.slice(1) + '.body')
  assert.ok(fs.statSync(name).size > 0, 'Empty download: ' + route)
  if (route.endsWith('.csv')) {
    const contents = fs.readFileSync(name, 'utf8')
    assert.ok(contents.startsWith('\ufeff"') && contents.endsWith('\r\n'), 'Invalid UTF-8 CSV framing: ' + route)
  }
}
console.log('Verified ' + anchors.size + ' HTML pages, anchors, redirects and ' + downloads.length + ' downloads.')
