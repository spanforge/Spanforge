import Link from 'next/link'
import { Block, Button, Card, Dates, Grid } from '../components/Editorial'
import { guides } from '../content/knowledge'
import { courses } from '../content/learning'
import { publications } from '../content/research'
import { resources } from '../content/resources'
import { description, pillars } from '../lib/site'

export const metadata = {
  alternates: { canonical: '/' },
  openGraph: { title: 'Spanforge | AI Governance Learning, Research & Advisory', url: '/', description },
}

function GovernanceCase() {
  return <aside className="case-panel" aria-labelledby="governance-case">
    <p className="eyebrow">Illustrative release decision</p>
    <h2 id="governance-case">Should a support assistant send replies on its own?</h2>
    <dl>
      <div><dt>Understand</dt><dd>A wrong policy answer could cause a customer to lose a refund.</dd></div>
      <div><dt>Govern</dt><dd>Approve a draft-only pilot. Give a named duty lead authority to pause it.</dd></div>
      <div><dt>Assure</dt><dd>Test edge cases and verify that escalation and rollback work before expanding access.</dd></div>
    </dl>
    <Link href="/knowledge/topics/readiness-gates">See how readiness gates work</Link>
  </aside>
}

export default function Home() {
  const course = courses.find(item => item.slug === 'ai-governance-practitioner')
  return <>
    <section className="hero"><div className="wrap hero-inner">
      <div><p className="eyebrow">Independent AI governance hub</p>
        <h1>Building the knowledge to govern AI responsibly.</h1>
        <p className="intro">Learn the regulations. Understand the risks. Develop the capabilities to govern AI effectively.</p>
        <div className="actions"><Button href="/learn">Explore Learning</Button><Button href="/knowledge" secondary>Explore Knowledge</Button></div>
      </div>
      <GovernanceCase />
    </div></section>

    <Block title="From requirements to decisions">
      <Grid variant="pillars">{pillars.map(([href, title, summary, icon]) => <Card key={href} heading="h3" {...{ href, title, summary, icon }} />)}</Grid>
    </Block>

    <section className="block featured-band"><div className="wrap featured-course">
      <div><p className="eyebrow">Featured learning path</p><h2>{course.title}</h2><p>{course.summary}</p>
        <p className="course-meta">{course.level} · {course.duration} · {course.lessons.length} lessons</p>
        <Button href={course.href}>View learning path</Button>
        <p><Link href="/resources/ai-inventory">Get the AI inventory</Link> · <Link href="/resources/readiness-checklist">Get the readiness checklist</Link></p>
      </div>
      <ol className="lesson-list">{course.lessons.map(lesson => <li key={lesson.slug}><Link href={lesson.href}>{lesson.title}</Link></li>)}</ol>
    </div></section>

    <Block title="Reference guides" href="/knowledge" linkText="Browse knowledge">
      <Grid>{['eu-ai-act', 'gdpr', 'iso-42001'].map(slug => {
        const guide = guides.find(item => item.slug === slug)
        return <Card key={slug} {...guide} heading="h3" label={guide.type + ' · ' + guide.jurisdiction} />
      })}</Grid>
    </Block>

    <Block title="Templates for everyday governance" href="/resources" linkText="Browse resources" variant="tint">
      <Grid>{resources.slice(0, 3).map(item => <Card key={item.slug} {...item} heading="h3" label="Template · CSV" />)}</Grid>
    </Block>

    <Block title="Latest research" href="/research" linkText="View research">
      <Grid>{publications.map(item => <Card key={item.slug} {...item} heading="h3" label={<>{item.type} · <Dates date={item.revised} /></>} />)}</Grid>
    </Block>

    <section className="advisory-band"><div className="wrap advisory-callout">
      <div><p className="eyebrow">Consulting & advisory</p><h2>Bring your governance questions.</h2><p>Discuss executive education, readiness reviews or the operating model your organisation needs.</p></div>
      <Button href="/advisory" secondary>Explore advisory services</Button>
    </div></section>
  </>
}
