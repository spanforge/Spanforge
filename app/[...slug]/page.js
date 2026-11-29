import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Button, Card, Dates, Grid, PageTop, Sections, Sources, StructuredData } from '../../components/Editorial'
import KnowledgeIndex from '../../components/KnowledgeIndex'
import { act, glossary, guides, nist, reviewed } from '../../content/knowledge'
import { courses } from '../../content/learning'
import { publications } from '../../content/research'
import { resources } from '../../content/resources'
import { policyCopy, services } from '../../content/site-copy'
import { practitionerCase, readinessExample } from '../../content/practitioner-case'
import { euObligations, hiringScenario } from '../../content/eu-ai-act'
import { categoryPages, email, pageMetadata, pages } from '../../lib/site'

export const dynamicParams = false
export function generateStaticParams() {
  return Object.keys(pages).map(href => ({ slug: href.slice(1).split('/') }))
}
export function generateMetadata({ params }) {
  const item = pages['/' + params.slug.join('/')]
  if (!item) notFound()
  return pageMetadata(item.title, item.summary, item.href)
}

function Catalogue({ items, label }) {
  return <Grid>{items.map(item => <Card key={item.slug} {...item} label={label(item)} />)}</Grid>
}

function glossaryAnchor(term) {
  return term.toLowerCase().replaceAll(' ', '-')
}

function Knowledge({ category }) {
  if (category === 'glossary') {
    return <><dl className="glossary">{glossary.map(([term, meaning]) => <div key={term} id={glossaryAnchor(term)}><dt>{term}</dt><dd>{meaning}</dd></div>)}</dl>
      <p>Reviewed <Dates date={reviewed} /></p><Sources sources={[act, nist]} /></>
  }
  const entries = guides.filter(guide => !category || guide.category === category)
    .map(({ title, summary, jurisdiction, type, topics, href, sections }) => ({
      title, summary, jurisdiction, type, topics, href,
      search: [['title', title], ['summary', summary], ['classification or topic', [jurisdiction, type, ...topics].join(' ')],
        ...sections.map(([name, body]) => [name, [name, ...[body].flat()].join(' ')])],
    }))
  if (!category) entries.push(...glossary.map(([title, summary]) => ({
    title, summary, type: 'Glossary term', topics: [], href: '/knowledge/glossary#' + glossaryAnchor(title),
    search: [['glossary term', title], ['glossary definition', summary]],
  })))
  return <>
    {!category && <div className="category-links">{categoryPages.map(item => <Link key={item.slug} href={item.href}>{item.title}</Link>)}</div>}
    <KnowledgeIndex entries={entries} />
  </>
}

function Advisory() {
  return <>
    <section className="prose advisory-intake">
      <h2>Discuss your use case</h2>
      <p>In the first conversation, we’ll establish the decision you need to make, the teams involved and the evidence you already have. That gives us a basis for agreeing the scope and next step. A short description of the use case is enough to start.</p>
      <div className="actions"><Button href="/contact">Discuss an enquiry</Button><Button href="#sample-deliverable" secondary>See a sample deliverable</Button></div>
    </section>
    <div className="grid two">{services.map(([name, description, inputs, deliverables]) => <section className="card static-card" key={name}>
      <h2>{name}</h2><p>{description}</p>
      <dl><dt>Typical inputs</dt><dd>{inputs}</dd><dt>Deliverable</dt><dd>{deliverables}</dd></dl>
    </section>)}</div>
    <section id="sample-deliverable" className="prose inset"><h2>Sample readiness review</h2>
      <p>This illustrative review covers a draft-only refund assistant. The review identifies what can proceed, what needs further work and who owns each action.</p>
      <ReadinessExample />
      <p><Link href="/resources/readiness-checklist">View the checklist and download the completed example</Link></p>
    </section>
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
      return <Catalogue items={courses} label={item => item.level + ' · ' + item.duration} />
    case '/knowledge':
      return <Knowledge />
    case '/research':
      return <Catalogue items={publications} label={item => <>{item.type} · <Dates date={item.date} /></>} />
    case '/resources':
      return <Catalogue items={resources} label={item => 'CSV · Version ' + item.version} />
    case '/advisory':
      return <Advisory />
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
    {isPractitioner && <>
      <h2>Case study</h2><p>{practitionerCase.summary}</p>
      <h2>Workbook and completed records</h2>
      <ul className="action-list">{practitionerCase.artifacts.map(slug => {
        const resource = resources.find(entry => entry.slug === slug)
        return <li key={slug}><Link href={resource.href}>{resource.title}</Link> · <Download slug={slug} suffix="-example">Completed example</Download></li>
      })}</ul>
    </>}
    <h2>Lessons</h2>
    <ol className="lesson-list">{item.lessons.map(lesson => <li key={lesson.slug}><Link href={lesson.href}>{lesson.title}</Link></li>)}</ol>
    <h2>Completion</h2><p>{item.completion}</p>
    {isPractitioner && <>
      <h2>Self-assessment rubric</h2><p>Mark each criterion met or needs revision. Rework any gaps, then ask a peer to trace the release decision back to the evidence.</p>
      <dl className="fact-list rubric">{practitionerCase.rubric.map(([criterion, requirement]) => <div key={criterion}><dt>{criterion}</dt><dd>{requirement}</dd></div>)}</dl>
    </>}
    <Sources sources={[...new Map(item.lessons.flatMap(lesson => lesson.sources).map(source => [source[1], source])).values()]} />
  </div>
}

function Lesson({ item }) {
  const next = item.course.lessons[item.index + 1]
  const stage = item.course.slug === 'ai-governance-practitioner' && practitionerCase.stages[item.slug]
  return <article className="prose">
    <h2>Concept</h2><p>{item.body}</p>
    <section className="exercise"><h2>{stage ? stage[0] : 'Exercise'}</h2><p>{item.exercise}</p>
      {stage && <><p>{stage[1]}</p><ul className="action-list">{stage.slice(2).map(slug => <li key={slug}><Link href={'/resources/' + slug}>{resources.find(resource => resource.slug === slug).title}</Link></li>)}</ul></>}
      <details className="worked-example"><summary>Show an illustrative answer</summary><p>{item.example}</p></details>
    </section>
    <Sources sources={item.sources} />
    <div className="actions"><Button href={next?.href || item.course.href}>{next ? 'Next lesson' : 'Review completion guidance'}</Button>
      {next && <Button href={item.course.href} secondary>All lessons</Button>}</div>
  </article>
}

function Guide({ item }) {
  return <article className="prose">
    <p className="article-meta">{item.jurisdiction} · {item.level} · Reviewed <Dates date={item.reviewed} /></p>
    <p>{item.audience} · {item.topics.join(' · ')}</p>
    {item.slug === 'eu-ai-act' && <EUActOverview />}
    <Sections items={item.sections} /><Sources sources={item.sources} />
    <p><Link href="/disclaimer">Educational disclaimer</Link> · <Link href="/contact#corrections">Request a correction</Link></p>
  </article>
}

function EUActOverview() {
  return <>
    <nav className="category-links" aria-label="On this page">
      <a href="#obligation-summary">Obligations at a glance</a><a href="#worked-scenario">Worked hiring scenario</a>
    </nav>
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

function Publication({ item }) {
  return <article className="prose">
    <p className="article-meta">Published <Dates date={item.date} /> · Revised <Dates date={item.revised} /></p>
    <Sections items={item.sections} /><Sources sources={item.sources} />
    <p><Link href="/contact#corrections">Request a correction</Link></p>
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

function Resource({ item }) {
  const readiness = item.slug === 'readiness-checklist'
  return <article className="prose">
    <p className="article-meta">CSV · Version {item.version} · {item.audience}</p>
    <h2>How to use it</h2><p>{item.instructions}</p>
    <div className="download-actions">
      <Download slug={item.slug} button>Download CSV template</Download>
      {(item.register || readiness) && <Download slug={item.slug} suffix="-example">Download completed example</Download>}
      {item.register && <Download slug={item.slug} suffix="-field-guide">Download field guide</Download>}
    </div>
    {readiness && <><h2>Worked release decision</h2><ReadinessExample /></>}
    {(item.register || readiness) && <p>Use this resource in the <Link href="/learn/ai-governance-practitioner">AI Governance Practitioner path</Link>.</p>}
    <h2>Template fields</h2>
    <div className="table-scroll" tabIndex={0} role="region" aria-label="Template fields">
      <table><caption>Prompts and illustrative examples</caption>
        <thead><tr><th scope="col">Field</th><th scope="col">What to record</th><th scope="col">Example</th></tr></thead>
        <tbody>{item.rows.map(([field, prompt, example]) => <tr key={field}><th scope="row">{field}</th><td>{prompt}</td><td>{example}</td></tr>)}</tbody>
      </table>
    </div>
    <h2>Limitations</h2><p>Adapt this starter to your policies and applicable requirements. Keep sensitive information in approved internal systems. Examples are hypothetical.</p>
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
}

function breadcrumb(item) {
  const segments = item.href.slice(1).split('/')
  return segments.slice(0, -1).map((_, index) => {
    const href = '/' + segments.slice(0, index + 1).join('/')
    return [href, pages[href].title]
  })
}

export default function Page({ params }) {
  const item = pages['/' + params.slug.join('/')]
  if (!item) notFound()
  const crumbs = breadcrumb(item)
  const label = item.kind === 'lesson' ? 'Lesson ' + (item.index + 1) + ' of ' + item.course.lessons.length : item.type
  return <>
    <PageTop {...item} crumbs={crumbs} label={label} />
    <div className="wrap content-pad">{renderers[item.kind](item)}</div>
    <StructuredData item={item} crumbs={crumbs} />
  </>
}
