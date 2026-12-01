import { categories, glossary, guides } from '../content/knowledge'
import { courses } from '../content/learning'
import { publications } from '../content/research'
import { resources } from '../content/resources'
import { resourceFiles } from './downloads'
import { base, description } from './config'
import { editorialTemplates } from './templates'
import { isBaseline } from '../content/baseline'
import { readArticles } from './articles'
import decisions from '../content/editorial-decisions.json'
import testDecisions from '../tests/fixtures/editorial-decisions.json'
import { approvalIndex, checkApproval, editorialPreview, statusOf, visible } from './publication'
import { anchorId, markdownInfo } from './markdown'
import { validateEditorialMetadata, validateIdentities } from './metadata-validation'

export { base, anchorId }
export const nav = [['/', 'Home'], ['/learn', 'Learn'], ['/knowledge', 'Knowledge'], ['/research', 'Research'], ['/resources', 'Resources'], ['/advisory', 'Advisory'], ['/about', 'About']]
export const policies = [['/privacy', 'Privacy'], ['/terms', 'Terms'], ['/disclaimer', 'Disclaimer']]
export const sections = {
  '/learn': ['Governance Academy', 'Open introductory learning paths for leaders, governance practitioners and engineers.'],
  '/knowledge': ['Knowledge Library','Browse guidance on AI regulations, standards, frameworks and governance practice.'],
  '/research': ['Research Centre', 'Comparative analysis, legislative summaries and practitioner commentary.'],
  '/resources': ['Practitioner Toolkit', 'Registers, checklists and worked examples for governing AI systems.'],
  '/advisory': ['Advisory Centre', 'Independent guidance for leaders and the teams responsible for AI governance.'],
  '/about': ['About Spanforge', description],
  '/contact': ['Contact Spanforge', 'Ask about advisory work, share feedback or request a correction.'],
  '/privacy': ['Privacy', 'How Spanforge handles information when you browse, use browser features or get in touch.'],
  '/terms': ['Terms of use', 'Terms for using Spanforge’s educational materials and downloadable templates.'],
  '/disclaimer': ['Disclaimer', 'The scope and limitations of Spanforge’s educational and advisory material.'],
  '/search': ['Search Spanforge', 'Find guidance, lessons, research, templates and glossary terms.'],
  '/saved': ['Saved items', 'Open the resources you saved in this browser.'],
}

export const categoryHref = slug => '/knowledge/' + slug

const kindLabels = {
  'regulatory-guide': 'Regulatory guide', 'standard-guide': 'Standard guide', 'framework-guide': 'Framework guide',
  'course-landing': 'Course', lesson: 'Lesson', 'research-paper': 'Research and analysis', comparison: 'Comparison',
  'practitioner-resource': 'Template', 'topic-guide': 'Topic guide', 'jurisdiction-profile': 'Jurisdiction profile',
  'risk-profile': 'Risk profile', 'incident-case': 'Incident case', 'industry-playbook': 'Industry playbook',
  'knowledge-centre': 'Knowledge centre', 'advisory-service': 'Advisory service', glossary: 'Glossary',
}

const libraryTypes = {
  'regulatory-guide': 'regulations', 'standard-guide': 'standards', 'framework-guide': 'standards', 'topic-guide': 'topics',
  'jurisdiction-profile': 'regulations', 'risk-profile': 'risks', 'incident-case': 'risks', 'industry-playbook': 'industries',
  'knowledge-centre': 'topics', glossary: 'glossary',
}
const extraCategories = [
  ['risks', 'AI Risk Repository', 'Risk scenarios, controls and evidence.'],
  ['industries', 'Industry Playbooks', 'Governance practices for specific sectors.'],
]
const standardEditions = { 'iso-42001': 'ISO/IEC 42001:2023', 'iso-23894': 'ISO/IEC 23894:2023', 'nist-ai-rmf': 'AI RMF 1.0', 'soc-2': 'AICPA SOC 2 reporting framework' }
const taxonomy = {
  hipaa: { industries: ['Healthcare'] },
  'nist-ai-rmf': { frameworks: ['NIST AI RMF'] },
  'iso-42001': { frameworks: ['ISO/IEC 42001'] },
  'iso-23894': { frameworks: ['ISO/IEC 23894'] },
  'soc-2': { frameworks: ['SOC 2'] },
  'governance-evidence-across-frameworks': { frameworks: ['NIST AI RMF', 'ISO/IEC 42001'] },
}
const instruments = { 'eu-ai-act': 'Regulation (EU) 2024/1689, as amended', gdpr: 'Regulation (EU) 2016/679', hipaa: '45 CFR Parts 160 and 164', 'india-dpdp': 'Digital Personal Data Protection Act, 2023 and Rules, 2025' }
const sourceId = url => 'source-' + anchorId(url.replace(/^https?:\/\//, ''))
const fixtureMode = process.env.NODE_ENV === 'development' && editorialPreview && process.env.SPANFORGE_TEST_CONTENT === '1'
const approvals = approvalIndex(fixtureMode ? [...decisions, ...testDecisions] : decisions)

function normaliseSources(sources = []) {
  return sources.map(source => {
    if (!Array.isArray(source)) return source
    const [title, url] = source
    return { id: sourceId(url), title, url, publisher: new URL(url).hostname, locator: null }
  })
}

function legacy(item, template, extra = {}) {
  const baseline = isBaseline(item.href)
  return {
    ...item, ...extra, template, id: item.id || anchorId(item.href), typeLabel: kindLabels[template],
    version: item.version || extra.version || (baseline ? '1.0' : null), language: item.language || 'en', status: statusOf(item),
    authors: item.authors || (baseline ? ['Spanforge'] : []), reviewers: item.reviewers || [],
    publishedAt: item.publishedAt || null, reviewedAt: item.reviewedAt || null, updatedAt: item.updatedAt || null, nextReviewAt: item.nextReviewAt || null,
    jurisdictions: item.jurisdiction ? [item.jurisdiction] : item.course?.jurisdictions || [],
    topics: item.topics || [], industries: taxonomy[item.slug]?.industries || [], frameworks: taxonomy[item.slug]?.frameworks || [],
    audiences: item.audience ? [item.audience] : item.course?.audiences || [],
    difficulty: item.level || item.course?.difficulty, relatedIds: item.relatedIds || [],
    changes: item.changes || (item.slug === 'six-questions-before-ai-kickoff' ? [{ date: item.revised, version: '1.1', summary: 'Revised the original discovery article for the governance knowledge hub.' }] : []),
    sources: normaliseSources(item.sources),
    baseline,
  }
}

const firstSentence = text => text?.match(/^.+?[.!?](?=\s|$)/)?.[0]

const markdownEntries =[...readArticles(), ...(fixtureMode ? readArticles('tests/fixtures') : [])].map(meta => ({
  ...meta, files: meta.files.map(({ body, ...file }) => file), baseline: false, href: meta.route,
  kind: 'article', typeLabel: kindLabels[meta.template], category: libraryTypes[meta.template], sources: normaliseSources(meta.sources),
  noindex: meta.status !== 'published',
  markdownAst: markdownInfo(meta.markdown),
}))
const courseEntries = courses.flatMap(course => {
  const lessons = course.lessons.filter(lesson => visible(lesson, editorialPreview))
  const sources = [...new Map(lessons.flatMap(lesson => lesson.sources).map(source => [source.url || source[1], source])).values()]
  const entry = legacy({ ...course, lessons, sources }, 'course-landing', { kind: 'course' })
  entry.lessonIds = lessons.map(lesson => lesson.id || anchorId(lesson.href))
  return [
    entry,
    ...course.lessons.map((lesson, index) => legacy({
      ...lesson,
      summary: lesson.summary || firstSentence(lesson.body) || 'Lesson ' + (index + 1) + ' of ' + course.title + '.', course: entry,
      index: lessons.indexOf(lesson),
    }, 'lesson', { kind: 'lesson' })),
  ]
})

const intro = [
  ...guides.map(item => {
    const template = item.category === 'regulations' ? 'regulatory-guide' : item.category === 'topics' ? 'topic-guide'
      : item.type === 'Standard' ? 'standard-guide' : 'framework-guide'
    return legacy(item, template, {
      kind: 'guide', edition: standardEditions[item.slug], instrument: instruments[item.slug],
      legalStatus: item.category === 'regulations' ? item.type : undefined,
      applicability: item.sections[0]?.[1], effectiveDates: item.sections.find(([name]) => name === 'Requirements & dates')?.[1],
    })
  }),
  ...courseEntries,
  ...publications.map(item => legacy(item, item.type === 'Comparative analysis' ? 'comparison' : 'research-paper', {
    kind: 'publication', version: item.slug === 'six-questions-before-ai-kickoff' ? '1.1' : item.version,
  })),
  ...resources.map(item => legacy(item, 'practitioner-resource', { kind: 'resource', files: resourceFiles(item).map(({ body, ...file }) => file) })),
]
const allEntries = [...intro, ...markdownEntries]
const published = allEntries.filter(item => visible(item, editorialPreview) && (!item.course || visible(item.course, editorialPreview)))

export const categoryPages = [...categories, ...extraCategories].filter(([slug]) =>
  slug === 'glossary' ? editorialPreview && glossary.length > 0 || published.some(entry => entry.template === 'glossary') : published.some(entry => entry.category === slug)
).map(([slug, title, summary]) => ({ href: categoryHref(slug), title, summary, slug, id: 'knowledge-' + slug, kind: 'category' }))

const staticEntries = Object.entries(sections).map(([href, [title, summary]]) => ({
  href, title, summary, id: anchorId(href), kind: 'section', noindex: ['/search', '/saved'].includes(href),
}))

export const glossaryEntries = (editorialPreview ? glossary : []).map(([title, summary]) => ({
  id: 'glossary-' + anchorId(title), title, summary, href: '/knowledge/glossary#' + anchorId(title), typeLabel: 'Glossary term', language: 'en',
}))

function validate() {
  const entries = [...staticEntries, ...categoryPages, ...intro, ...markdownEntries, ...glossaryEntries]
  validateIdentities(entries)
  for (const entry of entries) {
    const tag = entry.id || entry.href || 'unknown entry'
    if (!entry.template) {
      if (entry.kind === 'article') throw new Error(tag + ': missing template')
      continue
    }
    if (!kindLabels[entry.template]) throw new Error(tag + ': invalid template')
    checkApproval(entry, approvals)
    if (entry.status === 'published') validateEditorialMetadata(entry, editorialTemplates[entry.template])
  }
  const released = allEntries.filter(item => item.status === 'published' && (!item.course || item.course.status === 'published'))
  const liveIds = new Set(released.map(entry => entry.id))
  const livePaths = new Set(['/', ...released.map(entry => entry.href), ...staticEntries.map(entry => entry.href),
    ...categoryPages.filter(category => released.some(item => item.category === category.slug)).map(entry => entry.href)])
  for (const entry of allEntries.filter(item => item.status === 'published')) {
    for (const id of [...(entry.relatedIds || []), ...(entry.lessonIds || [])]) if (!liveIds.has(id)) throw new Error(entry.id + ': unresolved internal reference ' + id)
    if (entry.template === 'lesson') {
      const parent = released.find(item => item.id === (entry.courseId || entry.course?.id))
      if (!parent || parent.template !== 'course-landing' || parent.href + '/' + entry.slug !== entry.href || !parent.lessonIds.includes(entry.id)) {
        throw Error(entry.id + ': publish the matching parent course and include the lesson in its curriculum')
      }
    }
    for (const { url } of entry.markdownAst?.links || []) {
      const target = new URL(url, base + entry.href)
      if (!['https:', 'mailto:'].includes(target.protocol)) throw new Error(entry.id + ': unsafe Markdown link ' + url)
      if (target.origin === base && !livePaths.has(target.pathname)) throw new Error(entry.id + ': broken Markdown link ' + url)
      const linked = released.find(other => other.href === target.pathname)
      if (target.origin === base && target.hash && linked?.markdownAst) {
        const id = decodeURIComponent(target.hash.slice(1))
        const allowed = ['references', 'version-history', 'related', 'downloads', ...linked.markdownAst.headings.map(node => node.id)]
        if (!allowed.includes(id) && !linked.sources.some(source => 'cite-' + source.id === id)) throw new Error(entry.id + ': missing cross-reference anchor ' + url)
      }
    }
  }
}

validate()
export const pages = Object.fromEntries([...staticEntries, ...categoryPages, ...published].map(item => [item.href, item]))
export const pageList = Object.values(pages)
const centreDefinitions = [
  ['/knowledge/regulations', 'Regulatory Observatory'], ['/learn', 'Governance Academy'],
  ['/knowledge/standards', 'Framework Intelligence'], ['/knowledge/topics', 'Topics & Sectors'], ['/knowledge/risks', 'AI Risk Repository'],
  ['/research', 'Research Centre'], ['/resources', 'Practitioner Toolkit'],
  ['/knowledge/industries', 'Industry Playbooks'], ['/advisory', 'Advisory Centre'],
]
const leafKinds = new Set(['guide', 'course', 'publication', 'resource', 'article'])
export const countUnder = href => published.filter(item => leafKinds.has(item.kind) && item.href.startsWith(href + '/')).length
export const recentlyPublished = (limit = 3) => published
  .filter(item => leafKinds.has(item.kind) && item.status === 'published' && item.publishedAt)
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.title.localeCompare(b.title)).slice(0, limit)
export const centres = centreDefinitions.filter(([href]) => pages[href] && (href === '/advisory' ||
  published.some(item => item.href.startsWith(href + '/')))).map(([href]) => ({ href, title: pages[href].title, summary: pages[href].summary, count: countUnder(href) }))

const explicit = {
  'knowledge-regulations-eu-ai-act': ['knowledge-standards-nist-ai-rmf', 'learn-ai-governance-practitioner', 'resources-ai-inventory'],
  'knowledge-topics-readiness-gates': ['resources-readiness-checklist', 'learn-ai-governance-practitioner'],
  'learn-ai-governance-practitioner': ['resources-ai-inventory', 'resources-risk-register', 'resources-evidence-register', 'resources-readiness-checklist'],
  'resources-ai-inventory': ['learn-ai-governance-practitioner', 'resources-risk-register'],
}

export function relatedContent(item) {
  const preferredIds = [...(item.relatedIds || []), ...(explicit[item.id] || [])]
  const similarity = other => [['topics', 3], ['frameworks', 4], ['jurisdictions', 2], ['industries', 2]]
    .reduce((total, [field, weight]) => total + weight * (item[field] || []).filter(value => other[field]?.includes(value)).length, 0)
  const matches = published.filter(other => other.id !== item.id && (item.status !== 'published' || other.status === 'published'))
    .map(other => ({ other, score: similarity(other) })).filter(match => match.score > 0)
    .sort((a, b) => b.score - a.score).map(({ other }) => other)
  return [...new Set([...preferredIds.map(id => published.find(page => page.id === id)).filter(Boolean), ...matches])].slice(0, 4)
}

const searchRecords = [...published, ...glossaryEntries]
export function searchIndex(category) {
  return searchRecords.filter(item => !category || item.category === category).map(item => {
    const passages = [
      ...((item.sections || []).map(([label, body]) => [label, [body].flat().join(' ')])),
      ...(item.body ? [['Lesson', item.body], ['Exercise', item.exercise]] : []),
      ...(item.markdownAst ? [['Article', item.markdownAst.text]] : []),
      ...(item.instructions ? [['Instructions', item.instructions], ['Fields', item.rows.flat().join(' ')]] : []),
    ]
    const facets = {
      jurisdiction: item.jurisdictions || [], industry: item.industries || [], topic: item.topics || [],
      framework: item.frameworks || [], audience: item.audiences || [], type: [item.typeLabel],
      difficulty: item.difficulty ? [item.difficulty] : [],
    }
    return { id: item.id, href: item.href, title: item.title, summary: item.summary, type: item.typeLabel, facets, passages, keywords: item.keywords || [] }
  })
}

export function pageMetadata(item) {
  const article = item.status === 'published' && ['guide', 'publication', 'article', 'lesson'].includes(item.kind)
  return { title: item.title, description: item.summary, alternates: { canonical: item.href },
    authors: article ? item.authors.map(name => ({ name })) : undefined,
    robots: item.noindex ? { index: false, follow: false } : undefined,
    openGraph: { title: item.title, description: item.summary, url: item.href, siteName: 'Spanforge',
      ...(article ? { type: 'article', authors: item.authors, publishedTime: item.publishedAt, modifiedTime: item.updatedAt } : { type: 'website' }) } }
}
