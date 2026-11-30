import { validDate } from './publication.js'
import { taxonomy, templatePaths } from './taxonomy.js'

const text = value => typeof value === 'string' && Boolean(value.trim())
const identifier = value => typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)
const version = value => typeof value === 'string' && /^\d+\.\d+(?:\.\d+)?$/.test(value)
const versionNumber = value => value.split('.').map(Number)
const laterVersion = (a, b) => {
  const before = versionNumber(a), after = versionNumber(b)
  for (let index = 0; index < 3; index++) {
    const delta = (after[index] || 0) - (before[index] || 0)
    if (delta) return delta > 0
  }
  return false
}

export function validateIdentities(entries) {
  const ids = new Set()
  const routes = new Set(['/'])
  for (const { id, href, title, summary } of entries) {
    const tag = id || href || 'unknown entry'
    if (!identifier(id) || !text(title) || !text(summary)) throw Error(tag + ': missing or invalid ID, title or summary')
    if (!/^\/[a-z0-9][a-z0-9/-]*(#[a-z0-9-]+)?$/.test(href || '') || href.includes('//')) throw Error(tag + ': invalid route')
    if (ids.has(id) || routes.has(href)) throw Error(tag + ': duplicate ID or route')
    ids.add(id)
    routes.add(href)
  }
}

export function validateEditorialMetadata(item, headings) {
  const fail = message => { throw Error(item.id + ': ' + message) }
  const prefix = templatePaths[item.template]
  const route = item.href || item.route
  if (!identifier(item.id) || !identifier(item.slug) || !prefix || !route?.startsWith(prefix) || !route.endsWith('/' + item.slug)
    || (item.template === 'lesson' ? route.slice(prefix.length).split('/').length !== 2 : route !== prefix + item.slug))
    fail('use a stable identifier and a canonical route matching the template and slug')
  if (!/^[a-z]{2}(?:-[A-Z]{2})?$/.test(item.language || '') || !version(item.version)) fail('provide a language code and numeric edition version')
  for (const key of ['authors','reviewers']) {
    if (!Array.isArray(item[key]) || !item[key].length || !item[key].every(text) || new Set(item[key]).size !== item[key].length)
      fail('provide unique, attributable ' + key)
  }
  const { reviewedAt, publishedAt, updatedAt, nextReviewAt } = item
  if (![reviewedAt,publishedAt,updatedAt].every(validDate) || reviewedAt > publishedAt || publishedAt > updatedAt
    || (nextReviewAt && (!validDate(nextReviewAt) || nextReviewAt < reviewedAt))) fail('check review, publication, modification and next-review dates')
  for (const [key, vocabulary] of Object.entries(taxonomy)) {
    const value = item[key]
    if (value === undefined) continue
    if (key === 'difficulty' ? !vocabulary.includes(value)
      : !Array.isArray(value) || new Set(value).size !== value.length || value.some(name => !vocabulary.includes(name))) fail('use controlled values for ' + key)
  }
  if (!Array.isArray(item.topics) || !item.topics.length) fail('assign at least one controlled topic')
  if (!Array.isArray(item.relatedIds) || item.relatedIds.some(id => !identifier(id) || id === item.id) || new Set(item.relatedIds).size !== item.relatedIds.length)
    fail('relatedIds must contain unique identifiers for other assets')
  const changes = item.changes || []
  if (!changes.length || !changes.every((change, index) => version(change.version) && validDate(change.date) && text(change.summary)
    && change.date <= updatedAt && (!index || (changes[index - 1].date <= change.date && laterVersion(changes[index - 1].version, change.version))))
    || changes.at(-1).version !== item.version || changes.at(-1).date !== updatedAt) fail('record chronological version history ending at this version and updatedAt')
  const ids = new Set()
  for (const source of item.sources || []) {
    let url
    try { url = new URL(source.url) } catch {}
    if (!identifier(source.id) || ids.has(source.id) || !url || url.protocol !== 'https:' || url.username || url.password
      || !text(source.title) || !text(source.publisher) || !text(source.locator) || !validDate(source.accessedAt)
      || source.accessedAt > reviewedAt || !['primary','secondary'].includes(source.kind)) fail('each source needs a unique ID, HTTPS URL, publisher, passage locator, kind and access date')
    ids.add(source.id)
  }
  if (!item.sources?.some(source => source.kind === 'primary')) fail('record a primary source')
  const ast = item.markdownAst
  if (ast) {
    if (!headings?.every(heading => ast.headings.some(node => node.depth === 2 && node.title === heading))) fail('missing required level-two headings: ' + (headings || []).filter(heading => !ast.headings.some(node => node.depth === 2 && node.title === heading)).join(', '))
    const anchors = ast.headings.map(node => node.id)
    if (anchors.some(id => !id || ['references','related','version-history','downloads','footnote-label'].includes(id) || id.startsWith('cite-'))
      || new Set(anchors).size !== anchors.length) fail('heading anchors must be unique and unreserved')
    const cited = new Set(ast.citations.map(citation => citation.id))
    for (const citation of cited) if (!ids.has(citation)) fail('unresolved citation ' + citation)
    for (const source of ids) if (!cited.has(source)) fail('unused source ' + source + ': add an inline citation')
  }
  if (['regulatory-guide','jurisdiction-profile'].includes(item.template)) {
    if (!item.jurisdictions?.length || ![item.instrument,item.legalStatus,item.applicability].every(text)
      || !Array.isArray(item.effectiveDates) || !item.effectiveDates.length
      || !item.effectiveDates.every(date => validDate(date.date) && text(date.scope) && ids.has(date.sourceId))) fail('provide jurisdiction, instrument, legal status, applicability and sourced effective dates')
  }
  if (['standard-guide','framework-guide','regulatory-guide'].includes(item.template) && !text(item.edition)) fail('provide the instrument or framework edition')
  if (item.template === 'incident-case' && !validDate(item.incidentDate)) fail('provide incidentDate and explain whether the case is factual or illustrative')
  if (item.template === 'industry-playbook' && !item.industries?.length) fail('assign an industry')
  if (item.template === 'course-landing' && (!text(item.prerequisites) || !text(item.outcome) || !text(item.duration) || !item.lessonIds?.length)) fail('provide prerequisites, outcome, duration and lesson IDs')
  if (item.template === 'lesson' && !identifier(item.courseId || item.course?.id)) fail('link to a course ID')
  if (item.template === 'practitioner-resource' && !item.files?.length) fail('register at least one versioned download')
}
