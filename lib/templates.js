export const editorialTemplates = {
  'knowledge-centre': ['Scope', 'Topic navigation', 'Discovery'],
  'regulatory-guide': ['Scope and applicability', 'Effective dates', 'Obligations', 'Limitations'],
  'standard-guide': ['Scope', 'Structure', 'Application', 'Copyright boundaries'],
  'framework-guide': ['Purpose', 'Components', 'Application', 'Evidence', 'Limitations'],
  comparison: ['Compared editions', 'Method', 'Comparison', 'Gaps'],
  'jurisdiction-profile': ['Jurisdiction', 'Authorities', 'Instruments', 'Status and timeline'],
  'research-paper': ['Abstract', 'Research question', 'Methodology', 'Findings', 'Limitations'],
  'risk-profile': ['Definition', 'Context', 'Causes', 'Impacts', 'Controls', 'Evidence'],
  'incident-case': ['Date and case status', 'Verified facts', 'Uncertainty', 'Lessons'],
  'industry-playbook': ['Sector and scope', 'Scenarios', 'Controls', 'Evidence', 'Limitations'],
  'topic-guide': ['Scope', 'Application', 'Limitations'],
  'practitioner-resource': ['Purpose', 'Instructions', 'Worked example', 'Limitations'],
  'course-landing': ['Audience', 'Prerequisites', 'Objectives', 'Curriculum', 'Completion'],
  lesson: ['Learning objective', 'Reading', 'Example', 'Exercise', 'Model answer'],
  'advisory-service': ['Audience', 'Scope', 'Inputs', 'Method', 'Deliverables', 'Exclusions', 'Contact'],
  glossary: ['Terms', 'Related concepts'],
}

export const templateFixtureSlugs = Object.keys(editorialTemplates)

export function getTemplateFixture(slug) {
  if (process.env.NODE_ENV !== 'development') return null
  if (!templateFixtureSlugs.includes(slug)) return null
  const sections = editorialTemplates[slug]
  return {
    href: '/template-preview/' + slug, id: 'fixture-' + slug, slug, kind: 'article', template: slug,
    typeLabel: 'Development fixture', noindex: true, title: sections[0] + ' template preview',
    summary: 'Synthetic layout fixture for development.',
    markdown: sections.map(title => '## ' + title + '\n\nFixture text for checking headings, reflow and navigation.').join('\n\n') +
      '\n\n## Syntax examples\n\n> [!NOTE]\n> This fixture uses a callout.\n\n- Outer list\n  - Nested item\n\n| Field | Value |\n| --- | --- |\n| Example | Synthetic |\n\n' +
      '\x60\x60\x60diagram\nSynthetic process\nOne → Two\n\x60\x60\x60\n\nCheck a note[^fixture] and the [fixture source · Section 1](#cite-example).\n\n[^fixture]: Synthetic footnote.',
    sources: [{ id: 'example', title: 'Fixture source', publisher: 'Example', url: 'https://example.com/' }], relatedIds: [], changes: [],
  }
}
