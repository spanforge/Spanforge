import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArticleShell, Button, Card, Dates, EmptyState, Facts, Grid, PageTop, Sections, Sources, StructuredData } from '../../components/Editorial'
import KnowledgeIndex from '../../components/KnowledgeIndex'
import Glossary from '../../components/Glossary'
import { CopyEmail, Curriculum, Progress, SavedItems } from '../../components/LocalTools'
import { MarkdownArticle, markdownHeadings } from '../../components/MarkdownArticle'
import { Icon } from '../../components/Icons'
import { resources } from '../../content/resources'
import { policyCopy, services } from '../../content/site-copy'
import { practitionerCase, readinessExample } from '../../content/practitioner-case'
import { euObligations, hiringScenario } from '../../content/eu-ai-act'
import { anchorId, categoryPages, glossaryEntries, pageList, pageMetadata, pages, policies, searchIndex } from '../../lib/site'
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

const formatBytes = bytes => bytes < 1024 ? bytes + ' bytes' : (bytes / 1024).toFixed(bytes < 10240 ? 1 : 0) + ' KB'
const lessonLinks = item => (item.lessons || []).map(lesson => ({ id: lesson.id || anchorId(lesson.href), href: lesson.href, title: lesson.title }))

function Catalogue({ items, label, cta, empty }) {
  if (!items.length) return <EmptyState title={empty} />
  return <Grid>{items.map(item => <Card key={item.slug || item.href} {...item} label={label(item)} cta={cta} />)}</Grid>
}

function Knowledge({ category }) {
  if (category === 'glossary') {
    const related = {
      'AI inventory': ['Risk owner', 'Traceability'], 'Human oversight': ['Control', 'Deployer'],
      'Residual risk': ['Risk owner', 'Control'], Provider: ['Deployer'], Deployer: ['Provider', 'Human oversight'],
    }
    const entries = glossaryEntries.map(entry => ({ ...entry, related: glossaryEntries.filter(term => related[entry.title]?.includes(term.title)) }))
    const articles = searchIndex('glossary')
    if (!entries.length && !articles.length) return <EmptyState title="The glossary is being prepared" />
    return <>{entries.length > 0 && <><Glossary entries={entries} /><Sources sources={[
        { id: 'act', title: 'EU AI Act, Article 3', url: 'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-3', publisher: 'European Commission' },
        { id: 'rmf', title: 'NIST AI RMF 1.0', url: 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf', publisher: 'NIST' },
      ]} /></>}{articles.length > 0 && <KnowledgeIndex entries={articles} />}</>
  }
  const entries = searchIndex(category).filter(entry => category || entry.href.startsWith('/knowledge/'))
  return <KnowledgeIndex entries={entries} heading={category ? 'Guides' : 'All knowledge'} />
}

function Advisory() {
  const hasSample = Boolean(pages['/resources/readiness-checklist'])
  return <>
    <section className="lead-block">
      <h2>Discuss your use case</h2>
      <p>In the first conversation, we’ll establish the decision you need to make, the teams involved and the evidence you already have. That gives us a basis for agreeing the scope and next step. A short description of the use case is enough to start.</p>
      <div className="actions"><Button href="/contact">Discuss an enquiry</Button>{hasSample && <Button href="#sample-deliverable" secondary>See a sample deliverable</Button>}</div>
    </section>

    <h2 id="how-it-works">How an engagement works</h2>
    <ol className="steps">
      <li><h3>First conversation</h3><p>Share your role, the decision ahead and the evidence you already hold. Keep confidential material out of the first message.</p></li>
      <li><h3>Agreed written scope</h3><p>We agree the sources, use cases, inputs and deliverable in writing before any work begins.</p></li>
      <li><h3>Review and findings</h3><p>We review the supplied material and discuss the findings with the responsible team.</p></li>
    </ol>

    <h2 id="services">Services</h2>
    <div className="grid two mt-5">{services.map(([name, description, inputs, deliverables]) => <section className="card static-card" key={name}>
      <h3>{name}</h3><p>{description}</p>
      <dl><div><dt>Typical inputs</dt><dd>{inputs}</dd></div><div><dt>Deliverable</dt><dd>{deliverables}</dd></div></dl>
    </section>)}</div>

    {hasSample && <section id="sample-deliverable" className="prose inset"><h2>Sample readiness review</h2>
      <p>This illustrative review covers a draft-only refund assistant. The review identifies what can proceed, what needs further work and who owns each action.</p>
      <ReadinessExample />
      <p><Link href="/resources/readiness-checklist">View the checklist and download the completed example</Link></p>
    </section>}

    <section className="callout"><h2>Scope and exclusions</h2>
      <p>Services exclude software implementation, legal opinions, audit and certification. Paid engagements depend on employer policy, appropriate qualifications and an agreed written scope.</p>
      <div className="actions"><Button href="/contact">Discuss an enquiry</Button><Link className="text-link" href="/terms">Terms of use<Icon name="arrow" size={16} /></Link></div>
    </section>
  </>
}

function About() {
  return <div className="about-grid">
    <div className="prose">
      <section><h2>Our mission</h2><p>Make AI governance knowledge accessible to every professional and actionable for every organisation.</p>
      <p>Spanforge is an initiative of Sriram Advisory. It has moved from a software-led venture to an independent hub focused on AI governance, risk, compliance and assurance. Its work brings together professional education, source-based research and practical governance methods.</p></section>
      <section><h2>Editorial responsibility</h2><p>Spanforge publishes its learning and reference material under its organisational name. The guides provide review dates and official references. The research describes its methods and limitations.</p></section>
      <section id="editorial"><h2>Editorial policy</h2>
        <p>We prioritise official legislation, regulator publications and material from standards and framework publishers. We identify applicable roles and jurisdictions and distinguish laws, standards, contracts and recommended practices.</p>
        <p>Publication requires checks for source quality, factual accuracy, applicability, readability and accessibility. We keep material under review when those checks are incomplete. Priority guides are selected for periodic review and revisited when material changes arise.</p>
        <p>Research shows its methods and limitations. Educational examples are illustrative and references to standards link to their publishers.</p>
      </section>
      <section id="corrections-log"><h2>Corrections log</h2><p>No corrections have been recorded for this edition.</p><p><Link href="/contact#corrections">Request a correction</Link></p></section>
    </div>
    <aside className="about-aside" aria-label="About quick links">
      <h2>On this page</h2>
      <ul><li><a href="#editorial">Editorial policy</a></li><li><a href="#corrections-log">Corrections log</a></li></ul>
      <h2>Get in touch</h2>
      <p className="muted">Questions about our content or advisory work.</p>
      <Button href="/contact" secondary className="small">Contact Spanforge</Button>
    </aside>
  </div>
}

function Contact() {
  return <div className="grid two">
    <section className="card static-card"><span className="role-icon"><Icon name="mail" size={20} /></span><h2>General &amp; advisory enquiries</h2>
      <p>Share your role, the governance question you’re working on and what you’d like to achieve.</p>
      <ul className="checklist">
        <li><Icon name="check" size={16} />Your role and organisation type</li>
        <li><Icon name="check" size={16} />The decision or question in front of you</li>
        <li><Icon name="check" size={16} />Keep confidential information out of your first message</li>
      </ul>
      <CopyEmail email={email} />
    </section>
    <section id="corrections" className="card static-card"><span className="role-icon"><Icon name="source" size={20} /></span><h2>Request a correction</h2>
      <p>Help us keep the library accurate. Corrections are reviewed and recorded in the <Link href="/about#corrections-log">corrections log</Link>.</p>
      <ul className="checklist">
        <li><Icon name="check" size={16} />The page URL</li>
        <li><Icon name="check" size={16} />The wording in question</li>
        <li><Icon name="check" size={16} />A primary source, if you have one</li>
      </ul>
      <div className="actions"><a className="button secondary" href={'mailto:' + email + '?subject=Spanforge%20correction'}><Icon name="mail" size={16} />Email a correction</a></div>
    </section>
  </div>
}

function Policy({ path }) {
  return <>
    <div className="prose policy"><Sections items={policyCopy[path]} /></div>
    <nav className="policy-nav" aria-label="Other policies">{policies.filter(([href]) => href !== path).map(([href, label]) =>
      <Link key={href} className="chip" href={href}>{label}</Link>)}<Link className="chip" href="/contact">Contact Spanforge</Link></nav>
  </>
}

function SectionContent({ path }) {
  switch (path) {
    case '/learn':
      return <Catalogue items={pageList.filter(item => item.template === 'course-landing')} cta="View learning path" empty="Learning paths are being prepared"
        label={item => [item.difficulty, item.duration].filter(Boolean).join(' · ')} />
    case '/knowledge':
      return <Knowledge />
    case '/research':
      return <Catalogue items={pageList.filter(item => item.href.startsWith('/research/'))} cta="Read" empty="Research is being prepared"
        label={item => <>{item.type || item.typeLabel}{item.publishedAt && <> · <Dates date={item.publishedAt} /></>}</>} />
    case '/resources':
      return <Catalogue items={pageList.filter(item => item.template === 'practitioner-resource')} cta="View template" empty="Templates are being prepared"
        label={item => [...new Set(item.files.map(file => file.format))].join(', ') + ' · Version ' + item.version} />
    case '/search':
      return <KnowledgeIndex entries={searchIndex()} global />
    case '/saved':
      return <SavedItems items={searchIndex().filter(entry => !entry.href.includes('#'))} />
    case '/advisory': {
      const extra = pageList.filter(item => item.template === 'advisory-service')
      return <><Advisory />{extra.length > 0 && <div className="mt-7"><Catalogue items={extra} label={item => item.typeLabel} /></div>}</>
    }
    case '/about':
      return <About />
    case '/contact':
      return <Contact />
    default:
      return <Policy path={path} />
  }
}

function Course({ item }) {
  const isPractitioner = item.slug === 'ai-governance-practitioner'
  const lessons = lessonLinks(item)
  return <div className="prose">
    <dl className="fact-list">
      <div><dt>Who it’s for</dt><dd>{item.audience}</dd></div><div><dt>Prerequisites</dt><dd>{item.prerequisites}</dd></div>
      <div><dt>Estimated time</dt><dd>{item.duration}</dd></div><div><dt>Outcome</dt><dd>{item.outcome}</dd></div>
    </dl>
    <Progress courseId={item.id} courseTitle={item.title} lessonIds={item.lessonIds} />
    <h2 id="lessons">Lessons</h2>
    <Curriculum lessons={lessons} courseHref={item.href} />
    {isPractitioner && <>
      <h2 id="case-study">Case study</h2><p>{practitionerCase.summary}</p>
      <h2 id="workbook">Workbook and completed records</h2>
      <ul className="download-list">{practitionerCase.artifacts.filter(slug => pages['/resources/' + slug]).map(slug => {
        const resource = resources.find(entry => entry.slug === slug)
        return <li key={slug}><span className="file-icon"><Icon name="file" size={20} /></span>
          <span className="file-info"><Link href={resource.href}>{resource.title}</Link><span>Template and guidance</span></span>
          <Download slug={slug} suffix="-example" button>Completed example</Download></li>
      })}</ul>
    </>}
    <h2 id="completion">Completion</h2><p>{item.completion}</p>
    {isPractitioner && <>
      <h2 id="rubric">Self-assessment rubric</h2><p>Mark each criterion met or needs revision. Rework any gaps, then ask a peer to trace the release decision back to the evidence.</p>
      <dl className="fact-list rubric">{practitionerCase.rubric.map(([criterion, requirement]) => <div key={criterion}><dt>{criterion}</dt><dd>{requirement}</dd></div>)}</dl>
    </>}
    <Sources sources={item.sources} />
  </div>
}

function LessonFooter({ course, lessonId, lessonIds, previous, next }) {
  return <div className="lesson-footer">
    <Progress courseId={course.id} courseTitle={course.title} lessonIds={lessonIds} lessonId={lessonId} />
    <div className="actions">
      {previous && <Button href={previous.href} secondary><Icon name="arrowLeft" size={16} />Previous lesson</Button>}
      <Button href={next?.href || course.href}>{next ? 'Next lesson' : 'Back to course'}<Icon name="arrow" size={16} /></Button>
    </div>
  </div>
}

function Lesson({ item }) {
  const previous = item.course.lessons[item.index - 1]
  const next = item.course.lessons[item.index + 1]
  const stage = item.course.slug === 'ai-governance-practitioner' && practitionerCase.stages[item.slug]
  return <article className="prose">
    {item.objective && <><h2 id="objectives">Learning objective</h2><p>{item.objective}</p></>}
    <h2 id="reading">Reading</h2><p>{item.body}</p>
    <section className="exercise" id="exercise"><h2>{stage ? stage[0] : 'Exercise'}</h2><p>{item.exercise}</p>
      {stage && <><p>{stage[1]}</p><ul className="action-list">{stage.slice(2).filter(slug => pages['/resources/' + slug]).map(slug => <li key={slug}><Link href={'/resources/' + slug}>{resources.find(resource => resource.slug === slug).title}</Link></li>)}</ul></>}
      {item.example && <details className="worked-example"><summary>Show an illustrative answer</summary><p>{item.example}</p></details>}
    </section>
    <LessonFooter course={item.course} lessonIds={item.course.lessonIds} lessonId={item.id} previous={previous} next={next} />
    <Sources sources={item.sources} />
  </article>
}

function Guide({ item }) {
  const citations = guideCitations(item)
  return <article className="prose">
    <Facts items={[['Jurisdiction', item.jurisdiction], ['Legal status', item.legalStatus], ['Level', item.level],
      ['Instrument', item.instrument], ['Edition', item.edition], ['Audience', item.audience]]} chips={item.topics} />
    {item.slug === 'eu-ai-act' && <EUActOverview />}
    <Sections items={item.sections} citations={citations.bySection} /><Sources sources={item.sources} backlinks={citations.bySource} />
    <p className="article-meta mt-5">General educational material, not legal advice. <Link href="/disclaimer">Read the disclaimer</Link>.</p>
  </article>
}

function EUActOverview() {
  return <>
    <section id="obligation-summary"><h2>Obligations at a glance</h2>
      <p>Selected provisions under the amended Act. The evidence column gives examples of records to consider. Confirm exceptions, roles and transition rules for each deployment.</p>
      <div className="table-scroll stack-table" tabIndex={0} role="region" aria-label="EU AI Act obligations">
        <table><caption>Selected obligations, dates and example evidence</caption>
          <thead><tr><th scope="col">Role</th><th scope="col">Obligation</th><th scope="col">Application date</th><th scope="col">Evidence to consider</th></tr></thead>
          <tbody>{euObligations.map(row => <tr key={row.article}><th scope="row">{row.role}</th><td data-label="Obligation"><a href={row.source}>Article {row.article}</a><br />{row.obligation}</td><td data-label="Application date">{row.date}</td><td data-label="Evidence to consider">{row.evidence}</td></tr>)}</tbody>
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
  return <section id="comparison"><h2>Comparison matrix</h2><div className="table-scroll stack-table" tabIndex={0} role="region" aria-label="Evidence comparison">
    <table><caption>Documents and evidence considered in the comparison</caption>
      <thead><tr><th scope="col">Source and edition</th><th scope="col">Material compared</th><th scope="col">Limit of reuse</th></tr></thead>
      <tbody>{rows.map(([title, scope, gap]) => <tr key={title}><th scope="row">{title}</th><td data-label="Material compared">{scope}</td><td data-label="Limit of reuse">{gap}</td></tr>)}</tbody>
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
    <Facts items={[['Jurisdiction', item.jurisdictions?.join(', ')], ['Legal status', item.legalStatus], ['Level', item.difficulty],
      ['Audience', item.audiences?.join(', ')], ['Instrument', item.instrument], ['Edition', item.edition]]} chips={item.topics} />
    <MarkdownArticle markdown={item.markdown} />
    {item.template === 'course-landing' && curriculum?.length > 0 && <>
      <Progress courseId={item.id} courseTitle={item.title} lessonIds={lessonIds} />
      <Curriculum lessons={curriculum.map(lesson => ({ id: lesson.id, href: lesson.href, title: lesson.title }))} courseHref={item.href} />
    </>}
    {course && <LessonFooter course={course} lessonIds={lessonIds} lessonId={item.id}
      previous={index > 0 ? curriculum[index - 1] : undefined} next={curriculum[index + 1]} />}
    {item.files?.length > 0 && <><h2 id="downloads">Downloads</h2><FileLinks files={item.files} id={null} /></>}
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
  return <a className={button ? 'button secondary small' : undefined} href={'/downloads/' + slug + suffix + '.csv'} download>
    {button && <Icon name="download" size={16} />}{children}</a>
}

function ReadinessExample() {
  return <div className="table-scroll stack-table" tabIndex={0} role="region" aria-label="Sample readiness decision">
    <table><caption>Illustrative readiness decision for AI-014</caption>
      <thead><tr><th scope="col">Review area</th><th scope="col">Status</th><th scope="col">Decision evidence</th></tr></thead>
      <tbody>{readinessExample.map(([area, status, evidence]) => <tr key={area}><th scope="row">{area}</th><td data-label="Status">{status}</td><td data-label="Decision evidence">{evidence}</td></tr>)}</tbody>
    </table>
  </div>
}

function FileLinks({ files, id = 'downloads' }) {
  if (!files?.length) return null
  return <ul id={id || undefined} className="download-list">{files.map(file => <li key={file.name}>
    <span className="file-icon"><Icon name="download" size={20} /></span>
    <span className="file-info"><a href={'/downloads/' + file.name} download>{file.label}</a><span>{file.format} · {formatBytes(file.bytes)}</span></span>
  </li>)}</ul>
}

function Resource({ item }) {
  const readiness = item.slug === 'readiness-checklist'
  return <article className="prose">
    <Facts items={[['Audience', item.audience], ['Version', item.version], ['Formats', [...new Set((item.files || []).map(file => file.format))].join(', ')]]} />
    <h2 id="how-to-use">How to use it</h2><p>{item.instructions}</p>
    <h2 id="downloads-heading">Downloads</h2>
    <FileLinks files={item.files} />
    {readiness && <><h2 id="worked-release">Worked release decision</h2><ReadinessExample /></>}
    {(item.register || readiness) && pages['/learn/ai-governance-practitioner'] && <p className="inset">Use this resource in the <Link href="/learn/ai-governance-practitioner">AI Governance Practitioner path</Link>.</p>}
    <h2 id="template-fields">Template fields</h2>
    <div className="table-scroll stack-table" tabIndex={0} role="region" aria-label="Template fields">
      <table><caption>Prompts and illustrative examples</caption>
        <thead><tr><th scope="col">Field</th><th scope="col">What to record</th><th scope="col">Example</th></tr></thead>
        <tbody>{item.rows.map(([field, prompt, example]) => <tr key={field}><th scope="row">{field}</th><td data-label="What to record">{prompt}</td><td data-label="Example">{example}</td></tr>)}</tbody>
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
  if (item.kind === 'lesson') {
    if (item.objective) headings.push(['objectives', 'Learning objective'])
    headings.push(['reading', 'Reading'], ['exercise', 'Exercise'])
  }
  if (item.kind === 'course') {
    headings.push(['lessons', 'Lessons'])
    if (item.slug === 'ai-governance-practitioner') headings.push(['case-study', 'Case study'], ['workbook', 'Workbook and completed records'])
    headings.push(['completion', 'Completion'])
    if (item.slug === 'ai-governance-practitioner') headings.push(['rubric', 'Self-assessment rubric'])
  }
  if (item.kind === 'resource') {
    headings.push(['how-to-use', 'How to use it'], ['downloads-heading', 'Downloads'])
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

function sectionLabel(item) {
  if (item.kind === 'category') return 'Knowledge Library'
  if (policies.some(([href]) => href === item.href)) return 'Policies'
  return undefined
}

function SectionExtras({ item }) {
  if (item.href !== '/knowledge' || !categoryPages.length) return null
  return <ul className="chip-list mt-5"aria-label="Knowledge categories">
    {categoryPages.map(category => <li key={category.slug}><Link className="chip" href={category.href}>{category.title}</Link></li>)}
  </ul>
}

export default async function Page({ params }) {
  const { slug } = await params
  const item = getPage(slug)
  if (!item) notFound()
  const crumbs = breadcrumb(item)
  const label = item.kind === 'lesson' ? 'Lesson ' + (item.index + 1) + ' of ' + item.course.lessons.length + ' · ' + item.course.title : item.type
  return <>
    {item.template ? <ArticleShell item={item} crumbs={crumbs} label={label} headings={contents(item)} bookmarked={!item.noindex}>
      {renderers[item.kind](item)}
    </ArticleShell> : <>
      <PageTop {...item} crumbs={crumbs} label={label || sectionLabel(item)}><SectionExtras item={item} /></PageTop>
      <div className="wrap content-pad">{renderers[item.kind](item)}</div>
    </>}
    <StructuredData item={item} crumbs={crumbs} />
  </>
}
