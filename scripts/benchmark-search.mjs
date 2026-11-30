import { performance } from 'node:perf_hooks'
import { gzipSync } from 'node:zlib'
import { fields, getResults, prepareSearch, fits } from '../lib/search.js'

const terms = ['oversight','documentation','evidence','healthcare','regulation','framework','assurance','human','review','inventory','standard','data']
function dataset(size) {
  return Array.from({ length: size }, (_, id) => ({
    id: 'synthetic-' + id, href: '/synthetic/' + id, title: terms[id % terms.length] + ' example ' + id,
    summary: 'Fictional document used only for measuring local search.',
    keywords: [terms[(id + 5) % terms.length]], type: 'Synthetic document',
    facets: Object.fromEntries(fields.map(([key], index) => [key, [key + '-' + (id + index) % 7]])),
    passages: Array.from({ length: 5 }, (_, section) => ['Section ' + section,
      Array.from({ length: 36 }, (_, index) => terms[(Math.imul(index + 7, id + section + 3) ^ (index + section)) % terms.length] + (id * 13 + index).toString(36)).join(' ')]),
  }))
}

const queries = ['oversight', 'framework', 'human review', 'healthcare', 'documentation', 'no match here']
const report = [100, 500, 1000].map(size => {
  const json = JSON.stringify(dataset(size))
  global.gc?.()
  const baseline = process.memoryUsage().heapUsed
  const init = performance.now()
  const index = prepareSearch(JSON.parse(json))
  const loadMs = performance.now() - init
  global.gc?.()
  const heapBytes = Math.max(0, process.memoryUsage().heapUsed - baseline)
  for (const query of queries) getResults(index, query)
  const times = Array.from({ length: 180 }, (_, number) => {
    const start = performance.now()
    getResults(index, queries[number % queries.length]).filter(({ entry }) => fits(entry, { jurisdiction: 'jurisdiction-1', audience: 'audience-5' }))
    return performance.now() - start
  }).sort((a, b) => a - b)
  return { size, jsonBytes: Buffer.byteLength(json), gzipBytes: gzipSync(json).length, initMs: +loadMs.toFixed(2), heapBytes,
    queryMedianMs: +times[Math.floor(times.length * .5)].toFixed(2), queryP95Ms: +times[Math.floor(times.length * .95)].toFixed(2) }
})
console.log(JSON.stringify({ node: process.version, report }, null, 2))
