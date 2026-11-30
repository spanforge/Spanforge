import fs from 'node:fs'
import path from 'node:path'
import { editorialTemplates } from '../lib/templates.js'
import { templatePaths } from '../lib/taxonomy.js'

const [template, slug, title, courseSlug] = process.argv.slice(2)
const headings = editorialTemplates[template]
const validSlug = value => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value || '')
if (!headings || !validSlug(slug) || !title?.trim() || (template === 'lesson' && !validSlug(courseSlug))) {
  console.error('Usage: node scripts/new-content.mjs <template> <slug> "Title" [course-slug for lessons]')
  console.error('Templates: ' + Object.keys(editorialTemplates).join(', '))
  process.exit(2)
}

const route = templatePaths[template] + (template === 'lesson' ? courseSlug + '/' : '') + slug
const id = route.slice(1).replaceAll('/', '-')
const directory = path.resolve('content/articles')
const jsonPath = path.join(directory, id + '.json')
const markdownPath = path.join(directory, id + '.md')
if (fs.existsSync(jsonPath) || fs.existsSync(markdownPath)) throw Error('Starter already exists for ' + route)

const extra = {
  'regulatory-guide': { instrument: '', edition: '', legalStatus: '', applicability: '', effectiveDates: [] },
  'jurisdiction-profile': { instrument: '', legalStatus: '', applicability: '', effectiveDates: [] },
  'standard-guide': { edition: '' },
  'framework-guide': { edition: '' },
  'course-landing': { duration: '', prerequisites: '', outcome: '', lessonIds: [] },
  lesson: { courseId: '' },
  'incident-case': { incidentDate: null },
  'practitioner-resource': { files: [] },
}
const metadata = {
  id, slug, route, template, title, summary: 'Draft summary to replace before review.',
  status: 'draft', language: 'en', version: '1.0', authors: [], reviewers: [], approvalId: null,
  reviewedAt: null, publishedAt: null, updatedAt: null, nextReviewAt: null,
  jurisdictions: [], industries: [], topics: [], frameworks: [], audiences: [], keywords: [],
  relatedIds: [], sources: [], changes: [], ...extra[template],
}
fs.mkdirSync(directory, { recursive: true })
fs.writeFileSync(jsonPath, JSON.stringify(metadata, null, 2) + '\n', { flag: 'wx' })
fs.writeFileSync(markdownPath, headings.map(heading => '## ' + heading + '\n\n').join('\n'), { flag: 'wx' })
console.log('Created draft ' + route + ' in content/articles.')
