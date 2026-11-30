import test from 'node:test'
import assert from 'node:assert/strict'
import { fields, fits, getResults, prepareSearch } from '../lib/search.js'

const facets = Object.fromEntries(fields.map(([key]) => [key, [key + ' value']]))
const entry = (id, title, keywords = [], passage = 'other') => ({
  id, title, summary: 'Summary', facets, keywords, passages: [['Section', passage]],
})

test('ranks precise title and keywords ahead of body and supplies a relevant excerpt', () => {
  const entries = [entry('body', 'Case', [], 'case learning exercises mention oversight here'),
    entry('keyword', 'Checklist', ['oversight']), entry('title', 'Oversight guide'), entry('exact', 'Oversight')]
  const results = getResults(prepareSearch(entries), 'OvErSiGhT')
  assert.deepEqual(results.map(result => result.entry.id), ['exact', 'title', 'keyword', 'body'])
  assert.match(results.at(-1).excerpt, /mention oversight/)
  assert.deepEqual(getResults(prepareSearch(entries), 'not found'), [])
})

test('all seven facets combine and wrong values exclude the entry', () => {
  const item = entry('faceted', 'Example')
  const filters = Object.fromEntries(fields.map(([key]) => [key, key + ' value']))
  assert.equal(fields.length, 7)
  assert.ok(fits(item, filters))
  for (const [key] of fields) {
    assert.equal(fits(item, { ...filters, [key]: 'wrong' }), false)
    assert.ok(fits(item, { ...filters, [key]: 'wrong' }, key))
  }
})
