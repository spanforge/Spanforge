import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { approvalIndex, checkApproval, statusOf, visible } from '../lib/publication.js'
import { validateEditorialMetadata, validateIdentities } from '../lib/metadata-validation.js'
import { markdownInfo } from '../lib/markdown.js'
import { editorialTemplates } from '../lib/templates.js'
import { templatePaths } from '../lib/taxonomy.js'

const read = file => fs.readFileSync(new URL('./fixtures/' + file, import.meta.url), 'utf8')
const item = JSON.parse(read('articles/synthetic-incident.json'))
item.markdownAst = markdownInfo(read('articles/synthetic-incident.md'))
const records = JSON.parse(read('editorial-decisions.json'))
const approvals = approvalIndex(records)
const validate = entry => validateEditorialMetadata(entry, editorialTemplates[entry.template])

test('migration, draft, review, approval, publication and archive have distinct release behavior', () => {
  assert.equal(statusOf({ baseline: true }), 'draft')
  for (const status of ['draft','under-review','approved','archived']) assert.equal(visible({ status }), false)
  assert.equal(visible({ status: 'under-review' }, true), true)
  assert.equal(visible({ status: 'archived' }, true), false)
  assert.throws(() => checkApproval(item, new Map()), /explicit approval/)
  assert.throws(() => checkApproval({ ...item, version: '2.0' }, approvals), /explicit approval/)
  assert.throws(() => checkApproval({ ...item, reviewers: [] }, approvals), /attributed reviewer/)
  assert.throws(() => checkApproval({ ...item, reviewedAt: '2025-01-05' }, approvals), /review ≤ approval/)
  assert.throws(() => approvalIndex([...records, records[0]]), /duplicate approval/)
  assert.equal(checkApproval(item, approvals).contentId, item.id)
  assert.equal(visible(item), true)
})

test('publication validates canonical shape, dates, names, vocabulary, versions and sources', () => {
  validate(item)
  for (const [patch, reason] of [
    [{ href: '/research/synthetic-incident' }, /canonical route/],
    [{ authors: [] }, /attributable authors/],
    [{ updatedAt: '2024-12-30' }, /publication, modification/],
    [{ changes: [] }, /version history/],
    [{ topics: ['Uncontrolled topic'] }, /controlled values/],
    [{ sources: [{ ...item.sources[0], accessedAt: '2025-02-01' }] }, /access date/],
    [{ sources: [{ ...item.sources[0], locator: '' }] }, /passage locator/],
    [{ relatedIds: [item.id] }, /other assets/],
    [{ incidentDate: 'unknown' }, /incidentDate/],
    [{ markdownAst: { ...item.markdownAst, citations: [{ id: 'wrong' }] } }, /unresolved citation/],
    [{ markdownAst: { ...item.markdownAst, citations: [] } }, /unused source/],
  ]) assert.throws(() => validate({ ...item, ...patch }), reason)
})

test('AST resolves reference-style citations and rich headings and ignores fenced syntax', () => {
  const body = '## A **rich** heading\n\n[Source][one]\n\n[one]: #cite-fixture-source\n\n' +
    '\x60\x60\x60md\n## fake heading\n[Fake](#cite-fake)\n\x60\x60\x60\n'
  const ast = markdownInfo(body)
  assert.deepEqual(ast.headings.map(heading => heading.id), ['a-rich-heading'])
  assert.deepEqual(ast.citations.map(citation => citation.id), ['fixture-source'])
  assert.equal(templatePaths['incident-case'], '/knowledge/risks/')
  assert.equal(Object.keys(editorialTemplates).filter(type => type !== 'topic-guide').length, 15)
})

test('registry rejects duplicate routes and duplicate content IDs, including drafts', () => {
  const base = { ...item, href: item.route }
  assert.throws(() => validateIdentities([base, { ...base, id: 'some-draft', status: 'draft' }]), /duplicate ID or route/)
  assert.throws(() => validateIdentities([base, { ...base, href: '/knowledge/risks/other' }]), /duplicate ID or route/)
  assert.doesNotThrow(() => validateIdentities([base]))
})
