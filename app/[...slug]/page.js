import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArticleShell, Button, Card, Dates, Grid, PageTop, Sections, Sources, StructuredData } from '../../components/Editorial'
import KnowledgeIndex from '../../components/KnowledgeIndex'
import Glossary from '../../components/Glossary'
import { Progress, SavedItems } from '../../components/LocalTools'
import { MarkdownArticle, markdownHeadings } from '../../components/MarkdownArticle'
import { resources } from '../../content/resources'
import { policyCopy, services } from '../../content/site-copy'
import { practitionerCase, readinessExample } from '../../content/practitioner-case'
import { euObligations, hiringScenario } from '../../content/eu-ai-act'
import { anchorId, categoryPages, glossaryEntries, pageList, pageMetadata, pages, searchIndex } from '../../lib/site'
import { email } from '../../lib/config'
import { getTemplateFixture, templateFixtureSlugs } from '../../lib/templates'
import { markdownInfo } from '../../lib/markdown'

export const dynamicParams = false
export function generateStaticParams() {
  const paths = Object.keys(pages)
  if (process.env.NODE_ENV === 'development') paths.push(...templateFixtureSlugs
    .map(slug => '/template-preview/' + slug))
  return paths.map(href => ({ slug: href.slice(1).split('/') }))
}
const getPage = segments => pages['/' + segments.join('/')] ||
  (segments.length === 2 && segments[0] === 'template-preview' ? getTemplateFixture(segments[1]) : null)

export async function generateMetadata({ params }) {
  const { slug } = await params
  const item = getPage(slug)
  if (!item) notFound()
  return pageMetadata(item)
}

function Catalogue({ items, label }) {
  return <Grid>{items.map(item => <Card key={item.slug} {...item} label={label(item)} />)}</Grid>
}

function Knowledge({ category }) {
  if (category === 'glossary') {
    const related = {
      'AI inventory': ['Risk owner', 'Traceability'], 'Human oversight': ['Control', 'Deployer'],
      'Residual risk': ['Risk owner', 'Control'], Provider: ['Deployer'], Deployer: ['Provider', 'Human oversight'],
    }
    const entries = glossaryEntries.map(entry => ({ ...entry, related: glossaryEntries.filter(term => related[entry.title]?.includes(term.title)) }))
    const articles = searchIndex('glossary')
    return <>{entries.length > 0 && <><Glossary entries={entries} /><Sources sources={[
        { id: 'act', title: 'EU AI Act, Article 3', url: 'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-3', publisher: 'European Commission' },
        { id: 'rmf', title: 'NIST AI RMF 1.0', url: 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf', publisher: 'NIST' },
      ]} /></>}{articles.length > 0 && <KnowledgeIndex entries={articles} />}</>
  }
  const entries = searchIndex(category).filter(entry => category || entry.href.startsWith('/knowledge/'))
  return <>
    {!category && <div className="category-links">{categoryPages.map(item => <Link key={item.slug} href={item.href}>{item.title}</Link>)}</div>}
    <KnowledgeIndex entries={entries} />
  </>
}

function Advisory() {
  const hasSample = Boolean(pages['/resources/readiness-checklist'])
  return <>
    <section className="prose advisory-intake">
      <h2>Discuss your use case</h2>
      <p>In the first conversation, we’ll establish the decision you need to make, the teams involved and the evidence you already have. That gives us a basis for agreeing the scope and next step. A short description of the use case is enough to start.</p>
      <div className="actions"><Button href="/contact">Discuss an enquiry</Button>{hasSample && <Button href="#sample-deliverable" secondary>See a sample deliverable</Button>}</div>
    </section>
    <div className="grid two">{services.map(([name, description, inputs, deliverables]) => <section className="card static-card" key={name}>
      <h2>{name}</h2><p>{description}</p>
      <dl><dt>Typical inputs</dt><dd>{inputs}</dd><dt>Method</dt><dd>Agree the scope, review the supplied material and discuss findings with the responsible team.</dd>
        <dt>Deliverable</dt><dd>{deliverables}</dd><dt>Exclusions</dt><dd>Software implementation, legal opinions, audit and certification.</dd></dl>
    </section>)}</div>
    {hasSample && <section id="sample-deliverable" className="prose inset"><h2>Sample readiness review</h2>
      <p>This illustrative review covers a draft-only refund assistant. The review identifies what can proceed, what needs further work and who owns each action.</p>
      <ReadinessExample />
      <p><Link href="/resources/readiness-checklist">View the checklist and download the completed example</Link></p>
    </section>}
    <div className="prose inset"><h2>Scope and enquiries</h2>
      <p>Services exclude software implementation, legal opinions, audit and certification. Paid engagements depend on employer policy, appropriate qualifications and an agreed written scope.</p>
      <Button href="/contact">Discuss an enquiry</Button>
    </div>
  </>
}

function About() {
  return <div className="prose">
    <section><h2>Our mission</h2><p>Make AI governance knowledge accessible to every professional and actionable for every organisation.</p>
    <p>Spanforge is an initiative of Sriram Advisory. It has moved from a software-led venture to an independent hub focused on AI governance, risk, compliance and assurance. Its work brings together professional education, source-based research and practical governance methods.</p></section>
    <section><h2>Editorial responsibility</h2><p>Spanforge publishes its learning and reference material under its organisational name. The guides provide review dates and official references. The research describes its methods and limitations.</p><Link href="/contact">Contact Spanforge about editorial content</Link></section>
    <section id="editorial"><h2>Editorial policy</h2>
      <p>We prioritise official legislation, regulator publications and material from standards and framework publishers. We identify applicable roles and jurisdictions and distinguish laws, standards, contracts and recommended practices.</p>
      <p>Publication requires checks for source quality, factual accuracy, applicability, readability and accessibility. We keep material under review when those checks are incomplete. Priority guides are selected for periodic review and revisited when material changes arise.</p>
      <p>Research shows its methods and limitations. Educational examples are illustrative and references to standards link to their publishers.</p>
    </section>
    <section id="corrections-log"><h2>Corrections log</h2><p>No corrections have been recorded for this edition.</p><Link href="/contact#corrections">Request a correction</Link></section>
  </div>
}

function Contact() {
  return <div className="grid two">
    <section className="card static-card"><h2>General & advisory enquiries</h2>
      <p>Share your role, the governance question you’re working on and what you’d like to achieve. Keep confidential information out of your first message.</p>
      <a className="text-link" href={'mailto:' + email}>{email}</a>
    </section>
    <section id="corrections" className="card static-card"><h2>Request a correction</h2>
      <p>Include the page URL, the wording in question and a primary source if you have one.</p>
      <a className="text-link" href={'mailto:' + email + '?subject=Spanforge%20correction'}>Email a correction</a>
    </section>
  </div>
}

function SectionContent({ path }) {
  switch (path) {
    case '/learn':
      return <Catalogue items={pageList.filter(item => item.template === 'course-landing')} label={item => [item.difficulty, item.duration].filter(Boolean).join(' · ')} />
    case '/knowledge':
      return <Knowledge />
    case '/research':
      return <Catalogue items={pageList.filter(item => item.href.startsWith('/research/'))} label={item => <>{item.type || item.typeLabel}{item.publishedAt && <> · <Dates date={item.publishedAt} /></>}</>} />
    case '/resources':
      return <Catalogue items={pageList.filter(item => item.template === 'practitioner-resource')} label={item => [...new Set(item.files.map(file => file.format))].join(', ') + ' · Version ' + item.version} />
    case '/search':
      return <KnowledgeIndex entries={searchIndex()} global />
    case '/saved':
      return <SavedItems items={searchIndex().filter(entry => !entry.href.includes('#'))} />
    case '/advisory':
      return <><Advisory /><Catalogue items={pageList.filter(item => item.template === 'advisory-service')} label={item => item.typeLabel} /></>
    case '/about':
      return <About />
    case '/contact':
      return <Contact />
    default:
      return <div className="prose"><Sections items={policyCopy[path]} /><p><Link href="/contact">Contact Spanforge</Link></p></div>
  }
}

function Course({ item }) {
  const isPractitioner = item.slug === 'ai-governance-practitioner'
  return <div className="prose">
    <dl className="fact-list">
      <dt>Who it’s for</dt><dd>{item.audience}</dd><dt>Prerequisites</dt><dd>{item.prerequisites}</dd>
      <dt>Estimated time</dt><dd>{item.duration}</dd><dt>Outcome</dt><dd>{item.outcome}</dd>
    </dl>
    <Progress courseId={item.id} lessonIds={item.lessonIds} />
    {isPractitioner && <>
      <h2 id="case-study">Case study</h2><p>{practitionerCase.summary}</p>
      <h2 id="workbook">Workbook and completed records</h2>
      <ul className="action-list">{practitionerCase.artifacts.filter(slug => pages['/resources/' + slug]).map(slug => {
        const resource = resources.find(entry => entry.slug === slug)
        return <li key={slug}><Link href={resource.href}>{resource.title}</Link> · <Download slug={slug} suffix="-example">Completed example</Download></li>
      })}</ul>
    </>}
    <h2 id="lessons">Lessons</h2>
    <ol className="lesson-list">{item.lessons.map(lesson => <li key={lesson.slug}><Link href={lesson.href}>{lesson.title}</Link></li>)}</ol>
    <h2 id="completion">Completion</h2><p>{item.completion}</p>
    {isPractitioner && <>
      <h2 id="rubric">Self-assessment rubric</h2><p>Mark each criterion met or needs revision. Rework any gaps, then ask a peer to trace the release decision back to the evidence.</p>
      <dl className="fact-list rubric">{practitionerCase.rubric.map(([criterion, requirement]) => <div key={criterion}><dt>{criterion}</dt><dd>{requirement}</dd></div>)}</dl>
    </>}
    <Sources sources={item.sources} />
  </div>
}

function Lesson({ item }) {
  const previous = item.course.lessons[item.index - 1]
  const next = item.course.lessons[item.index + 1]
  const stage = item.course.slug === 'ai-governance-practitioner' && practitionerCase.stages[item.slug]
  return <article className="prose">
    <h2 id="objectives">Learning objective</h2><p>{item.title}. Apply the concept to the case in the exercise.</p>
    <h2 id="reading">Reading</h2><p>{item.body}</p>
    <section className="exercise" id="exercise"><h2>{stage ? stage[0] : 'Exercise'}</h2><p>{item.exercise}</p>
      {stage && <><p>{stage[1]}</p><ul className="action-list">{stage.slice(2).filter(slug => pages['/resources/' + slug]).map(slug => <li key={slug}><Link href={'/resources/' + slug}>{resources.find(resource => resource.slug === slug).title}</Link></li>)}</ul></>}
      <details className="worked-example"><summary>Show an illustrative answer</summary><p>{item.example}</p></details>
    </section>
    <Sources sources={item.sources} />
    <Progress courseId={item.course.id} lessonIds={item.course.lessonIds} lessonId={item.id} />
    <div className="actions"><Button href={next?.href || item.course.href}>{next ? 'Next lesson' : 'Review completion guidance'}</Button>
      {previous && <Button href={previous.href} secondary>Previous lesson</Button>}
      {next && <Button href={item.course.href} secondary>All lessons</Button>}</div>
  </article>
}

function Guide({ item }) {
  const citations = guideCitations(item)
  return <article className="prose">
    <p className="article-meta">{[item.jurisdiction, item.level, item.legalStatus, item.edition || item.instrument].filter(Boolean).join(' · ')}</p>
    <p>{item.audience} · {item.topics.join(' · ')}</p>
    {item.slug === 'eu-ai-act' && <EUActOverview />}
    <Sections items={item.sections} citations={citations.bySection} /><Sources sources={item.sources} backlinks={citations.bySource} />
    <p><Link href="/disclaimer">Educational disclaimer</Link></p>
  </article>
}

function EUActOverview() {
  return <>
    <section id="obligation-summary"><h2>Obligations at a glance</h2>
      <p>Selected provisions under the amended Act. The evidence column gives examples of records to consider. Confirm exceptions, roles and transition rules for each deployment.</p>
      <div className="table-scroll" tabIndex={0} role="region" aria-label="EU AI Act obligations">
        <table><caption>Selected obligations, dates and example evidence</caption>
          <thead><tr><th scope="col">Role</th><th scope="col">Obligation</th><th scope="col">Application date</th><th scope="col">Evidence to consider</th></tr></thead>
          <tbody>{euObligations.map(row => <tr key={row.article}><th scope="row">{row.role}</th><td><a href={row.source}>Article {row.article}</a><br />{row.obligation}</td><td>{row.date}</td><td>{row.evidence}</td></tr>)}</tbody>
        </table>
      </div>
    </section>
    <section id="worked-scenario"><h2>Worked scenario for a hiring tool</h2><ol className="action-list">{hiringScenario.map(step => <li key={step}>{step}</li>)}</ol></section>
  </>
}

function guideCitations(item) {
  const locators = {
    'eu-ai-act': { 'scope-applicability': 'Articles 2 and 3', 'requirements-dates': 'Article 113', enforcement: 'Articles 99 and 101' },
    gdpr: { 'scope-applicability': 'Articles 3 and 4', requirements: 'Articles 5, 22 and 35' },
    hipaa: { 'scope-applicability': 'Who is Covered by the Security Rule', requirements: 'What is Required by the Security Rule' },
    'india-dpdp': { 'scope-applicability': 'Section 3' },
    'nist-ai-rmf': { 'recommended-practices': 'Part 2, Section 5' },
    'iso-42001': { 'scope-applicability': 'ISO public overview' },
    'iso-23894': { 'scope-applicability': 'ISO public overview' },
  }
  const bySection = {}
  const bySource = {}
  const source = item.sources[0]
  for (const [section, locator] of Object.entries(locators[item.slug] || {})) {
    if (!item.sections.some(([title]) => anchorId(title) === section)) continue
    const citation = { source, locator, backlink: 'cite-back-' + section }
    bySection[section] = [citation]
    ;(bySource[source.id] ||= []).push(citation)
  }
  return { bySection, bySource }
}

function Comparison() {
  const rows = [
    ['EU AI Act, amended consolidated text', 'Articles 9, 11 and 14', 'Applicable duties depend on the system and role. Check the documentation requirements separately.'],
    ['NIST AI RMF 1.0', 'AI RMF Core', 'Evidence can support a voluntary risk decision when it preserves the context and measures.'],
    ['ISO/IEC 42001:2023', 'Public management-system description', 'A clause-level mapping requires the licensed standard.'],
  ]
  return <section id="comparison"><h2>Comparison matrix</h2><div className="table-scroll" tabIndex={0} role="region" aria-label="Evidence comparison">
    <table><caption>Documents and evidence considered in the comparison</caption>
      <thead><tr><th scope="col">Source and edition</th><th scope="col">Material compared</th><th scope="col">Limit of reuse</th></tr></thead>
      <tbody>{rows.map(([title, scope, gap]) => <tr key={title}><th scope="row">{title}</th><td>{scope}</td><td>{gap}</td></tr>)}</tbody>
    </table>
  </div></section>
}

function Article({ item }) {
  const ast = item.markdownAst || markdownInfo(item.markdown)
  const backlinks = Object.create(null)
  for (const citation of ast.citations) (backlinks[citation.id] ||= []).push(citation)
  const course = item.template === 'lesson' && pageList.find(entry => entry.id === item.courseId)
  const lessonIds = course?.lessonIds || item.lessonIds
  const index = lessonIds?.indexOf(item.id)
  const curriculum = lessonIds?.map(id => pageList.find(entry => entry.id === id)).filter(Boolean)
  return <article className="prose">
    {(item.instrument || item.edition || item.legalStatus) && <p className="article-meta">{[item.instrument, item.edition, item.legalStatus].filter(Boolean).join(' · ')}</p>}
    <MarkdownArticle markdown={item.markdown} />
    {item.template === 'course-landing' && curriculum?.length > 0 && <>
      <Progress courseId={item.id} lessonIds={lessonIds} />
      <ol className="lesson-list">{curriculum.map(lesson => <li key={lesson.id}><Link href={lesson.href}>{lesson.title}</Link></li>)}</ol>
    </>}
    {course && <><Progress courseId={course.id} lessonId={item.id} lessonIds={lessonIds} />
      <div className="actions">
        {index > 0 && curriculum[index - 1] && <Button href={curriculum[index - 1].href} secondary>Previous lesson</Button>}
        <Button href={curriculum[index + 1]?.href || course.href}>{curriculum[index + 1] ? 'Next lesson' : 'Back to course'}</Button>
      </div></>}
    <FileLinks files={item.files} />
    <Sources sources={item.sources} backlinks={backlinks} />
  </article>
}

function Publication({ item }) {
  const comparison = item.template === 'comparison'
  return <article className="prose">
    {comparison && <Comparison />}
    <Sections items={item.sections} /><Sources sources={item.sources} />
  </article>
}

function Download({ slug, suffix = '', children, button = false }) {
  return <a className={button ? 'button' : undefined} href={'/downloads/' + slug + suffix + '.csv'} download>{children}</a>
}

function ReadinessExample() {
  return <div className="table-scroll" tabIndex={0} role="region" aria-label="Sample readiness decision">
    <table><caption>Illustrative readiness decision for AI-014</caption>
      <thead><tr><th scope="col">Review area</th><th scope="col">Status</th><th scope="col">Decision evidence</th></tr></thead>
      <tbody>{readinessExample.map(([area, status, evidence]) => <tr key={area}><th scope="row">{area}</th><td>{status}</td><td>{evidence}</td></tr>)}</tbody>
    </table>
  </div>
}

function FileLinks({ files }) {
  if (!files?.length) return null
  return <ul id="downloads" className="download-actions">{files.map(file => <li key={file.name}>
    <a href={'/downloads/' + file.name} download>{file.label}</a> <span className="article-meta">({file.format}, {file.bytes.toLocaleString('en-GB')} bytes)</span>
  </li>)}</ul>
}

function Resource({ item }) {
  const readiness = item.slug === 'readiness-checklist'
  return <article className="prose">
    <p className="article-meta">{item.audience}</p>
    <h2 id="how-to-use">How to use it</h2><p>{item.instructions}</p>
    <FileLinks files={item.files} />
    {readiness && <><h2 id="worked-release">Worked release decision</h2><ReadinessExample /></>}
    {(item.register || readiness) && pages['/learn/ai-governance-practitioner'] && <p>Use this resource in the <Link href="/learn/ai-governance-practitioner">AI Governance Practitioner path</Link>.</p>}
    <h2 id="template-fields">Template fields</h2>
    <div className="table-scroll" tabIndex={0} role="region" aria-label="Template fields">
      <table><caption>Prompts and illustrative examples</caption>
        <thead><tr><th scope="col">Field</th><th scope="col">What to record</th><th scope="col">Example</th></tr></thead>
        <tbody>{item.rows.map(([field, prompt, example]) => <tr key={field}><th scope="row">{field}</th><td>{prompt}</td><td>{example}</td></tr>)}</tbody>
      </table>
    </div>
    <h2 id="limitations">Limitations</h2><p>Adapt this starter to your policies and applicable requirements. Keep sensitive information in approved internal systems. Examples are hypothetical.</p>
  </article>
}

const renderers = {
  section: item => <SectionContent path={item.href} />,
  category: item => <Knowledge category={item.slug} />,
  course: item => <Course item={item} />,
  lesson: item => <Lesson item={item} />,
  guide: item => <Guide item={item} />,
  publication: item => <Publication item={item} />,
  resource: item => <Resource item={item} />,
  article: item => <Article item={item} />,
}

function contents(item) {
  const headings = []
  if (item.kind === 'guide' && item.slug === 'eu-ai-act') headings.push(['obligation-summary', 'Obligations at a glance'], ['worked-scenario', 'Worked hiring scenario'])
  if (item.template === 'comparison' && item.kind === 'publication') headings.push(['comparison', 'Comparison matrix'])
  if (item.sections) headings.push(...item.sections.map(([title]) => [anchorId(title), title]))
  if (item.markdown) headings.push(...markdownHeadings(item.markdown))
  if (item.kind === 'article' && item.files?.length) headings.push(['downloads', 'Downloads'])
  if (item.kind === 'lesson') headings.push(['objectives', 'Learning objective'], ['reading', 'Reading'], ['exercise', 'Exercise'])
  if (item.kind === 'course') {
    if (item.slug === 'ai-governance-practitioner') headings.push(['case-study', 'Case study'], ['workbook', 'Workbook and completed records'])
    headings.push(['lessons', 'Lessons'], ['completion', 'Completion'])
    if (item.slug === 'ai-governance-practitioner') headings.push(['rubric', 'Self-assessment rubric'])
  }
  if (item.kind === 'resource') {
    headings.push(['how-to-use', 'How to use it'], ['downloads', 'Downloads'])
    if (item.slug === 'readiness-checklist') headings.push(['worked-release', 'Worked release decision'])
    headings.push(['template-fields', 'Template fields'], ['limitations', 'Limitations'])
  }
  if (item.sources?.length) headings.push(['references', 'References'])
  return headings
}

function breadcrumb(item) {
  const segments = item.href.slice(1).split('/')
  return segments.slice(0, -1).map((_, index) => {
    const href = '/' + segments.slice(0, index + 1).join('/')
    return [href, pages[href]?.title]
  }).filter(([, title]) => title)
}

export default async function Page({ params }) {
  const { slug } = await params
  const item = getPage(slug)
  if (!item) notFound()
  const crumbs = breadcrumb(item)
  const label = item.kind === 'lesson' ? 'Lesson ' + (item.index + 1) + ' of ' + item.course.lessons.length : item.type
  return <>
    {item.template ? <ArticleShell item={item} crumbs={crumbs} label={label} headings={contents(item)} bookmarked={!item.noindex}>
      {renderers[item.kind](item)}
    </ArticleShell> : <>
      <PageTop {...item} crumbs={crumbs} label={label} />
      <div className="wrap content-pad">{renderers[item.kind](item)}</div>
    </>}
    <StructuredData item={item} crumbs={crumbs} />
  </>
}
