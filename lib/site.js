import { categories, guides } from '../content/knowledge'
import { courses } from '../content/learning'
import { publications } from '../content/research'
import { resources } from '../content/resources'

export const base = 'https://www.getspanforge.com'
export const email = 'sriram@getspanforge.com'
export const description = 'An independent learning, research and advisory hub for AI governance, risk and compliance.'
export const nav = [['/', 'Home'], ['/learn', 'Learn'], ['/knowledge', 'Knowledge'], ['/research', 'Research'], ['/resources', 'Resources'], ['/advisory', 'Advisory'], ['/about', 'About']]
export const policies = [['/privacy', 'Privacy'], ['/terms', 'Terms'], ['/disclaimer', 'Disclaimer']]
export const pillars = [
  ['/learn', 'Learning', 'Build a release brief, a risk register or an evaluation plan through worked exercises.', 'book'],
  ['/knowledge', 'Knowledge', 'Find which rules apply, when obligations begin and what to check next.', 'library'],
  ['/research', 'Research', 'Compare evidence requirements and see where framework mappings break down.', 'research'],
  ['/resources', 'Practitioner Resources', 'Start an AI inventory, review a supplier or rehearse an oversight decision.', 'files'],
  ['/advisory', 'Consulting & Advisory', 'Scope a leadership briefing, readiness review or governance operating model.', 'dialog'],
]
export const sections = {
  '/learn': ['Learn', 'Structured, open learning paths for the people who oversee, operate and build AI systems.'],
  '/knowledge': ['Knowledge library', 'Find source-backed guidance on AI regulations, standards, frameworks and governance practice.'],
  '/research': ['Research', 'Comparative analysis and legislative summaries with published methods, sources and limitations.'],
  '/resources': ['Practitioner resources', 'Download and adapt templates for governing AI systems in your organisation.'],
  '/advisory': ['Consulting & advisory', 'Independent guidance for leadership teams and the people responsible for AI governance.'],
  '/about': ['About Spanforge', description],
  '/contact': ['Contact Spanforge', 'Ask about advisory work, share feedback or request a correction.'],
  '/privacy': ['Privacy', 'How Spanforge handles information when you browse, download or get in touch.'],
  '/terms': ['Terms of use', 'Terms for using Spanforge’s educational materials and downloadable templates.'],
  '/disclaimer': ['Disclaimer', 'The scope and limitations of Spanforge’s educational and advisory material.'],
}
export const categoryPages = categories.map(([slug, title, summary]) => ({ href: '/knowledge/' + slug, title, summary, slug }))
const entries = [
  ...Object.entries(sections).map(([href, [title, summary]]) => ({ href, title, summary, kind: 'section' })),
  ...categoryPages.map(item => ({ ...item, kind: 'category' })),
  ...guides.map(item => ({ ...item, kind: 'guide' })),
  ...courses.flatMap(course => [
    { ...course, kind: 'course' },
    ...course.lessons.map((lesson, index) => ({ ...lesson, summary: 'A lesson in ' + course.title + '.', course, index, kind: 'lesson' })),
  ]),
  ...publications.map(item => ({ ...item, kind: 'publication' })),
  ...resources.map(item => ({ ...item, kind: 'resource' })),
]
export const pages = Object.fromEntries(entries.map(item => [item.href, item]))

export function pageMetadata(title, summary, href) {
  return { title, description: summary, alternates: { canonical: href }, openGraph: { title, description: summary, url: href } }
}
