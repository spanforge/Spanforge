import Link from 'next/link'
import { centres, pages, recentlyPublished } from '../lib/site'
import { description } from '../lib/config'
import { Card, Dates } from '../components/Editorial'
import { Icon } from '../components/Icons'

export const metadata = {
  alternates: { canonical: '/' },
  openGraph: { title: 'Spanforge | AI Governance, Risk & Compliance', url: '/', description },
}

const approved = path => pages[path]?.status === 'published' ? pages[path] : undefined
const featuredGuides = ['/knowledge/regulations/eu-ai-act', '/knowledge/standards/iso-42001', '/knowledge/standards/nist-ai-rmf'].map(approved).filter(Boolean)
const popular = ['EU AI Act', 'ISO/IEC 42001', 'NIST AI RMF', 'Human oversight', 'Risk register']

const roles = [
  { icon: 'compass', title: 'Leaders and boards', text: 'Decide what to oversee, who owns it and when to stop.', href: '/learn/ai-governance-for-leaders' },
  { icon: 'layers', title: 'Governance practitioners', text: 'Inventories, risk registers and release evidence.', href: '/learn/ai-governance-practitioner', fallback: '/resources' },
  { icon: 'wrench', title: 'Engineers and architects', text: 'Evaluations, permissions and monitoring in practice.', href: '/learn/ai-governance-engineering' },
].map(role => ({ ...role, href: approved(role.href) ? role.href : pages[role.fallback] ? role.fallback : '/learn' }))

const principles = [
  { icon: 'source', title: 'Primary sources first', text: 'We work from official legislation, regulator publications and the publishers of standards and frameworks, and link to them.' },
  { icon: 'calendar', title: 'Reviewed and dated', text: 'Guides show review dates, versions and references. Material stays in review until source, accuracy and accessibility checks are complete.' },
  { icon: 'scale', title: 'Clear about limits', text: 'We separate binding law from standards and good practice, and say where a mapping needs the licensed standard or legal advice.' },
]

function countLabel(count, href) {
  if (!count) return 'Explore'
  const noun = href === '/learn' ? 'learning path' : href === '/resources' ? 'template' : href.startsWith('/research') ? 'publication' : 'guide'
  return count + ' ' + noun + (count === 1 ? '' : 's')
}

function Feature({ item, label }) {
  return <article className="feature">
    <p className="eyebrow">{label}</p>
    <h3><Link href={item.href}>{item.title}</Link></h3>
    <p>{item.summary}</p>
    {item.reviewedAt && <p className="article-meta">Reviewed <Dates date={item.reviewedAt} /></p>}
    <Link className="text-link" href={item.href} aria-hidden="true" tabIndex={-1}>Read<Icon name="arrow" size={16} /></Link>
  </article>
}

export default function Home() {
  const guide = featuredGuides[0]
  const course = approved('/learn/ai-governance-practitioner')
  const research = approved('/research/governance-evidence-across-frameworks')
  const recent = recentlyPublished(3)
  return <>
    <section className="home-hero"><div className="wrap hero-layout">
      <div>
        <p className="eyebrow">Independent knowledge &amp; research</p>
        <h1>The knowledge to govern AI.</h1>
        <p className="intro">Explore regulations, understand emerging risks and develop practical governance capabilities, with every claim traced to its source.</p>
        <form action="/search" className="hero-search" role="search">
          <label className="visually-hidden" htmlFor="home-search">Search Spanforge</label>
          <span className="search-icon"><Icon name="search" size={20} /></span>
          <input id="home-search" type="search" name="q" placeholder="Search regulations, frameworks, risks…" autoComplete="off" />
          <button className="button" type="submit">Search</button>
        </form>
        <div className="popular"><span>Popular:</span>
          <ul className="chip-list">{popular.map(term => <li key={term}><Link className="chip" href={'/search?q=' + encodeURIComponent(term)}>{term}</Link></li>)}</ul>
        </div>
      </div>
      <aside className="role-panel" aria-labelledby="start-here">
        <h2 id="start-here">Start where you are</h2>
        <p>Free, open learning paths. No account needed.</p>
        <ul className="role-list">{roles.map(role => <li key={role.title}><Link href={role.href}>
          <span className="role-icon"><Icon name={role.icon} size={20} /></span>
          <span><strong>{role.title}</strong><span>{role.text}</span></span>
          <Icon name="arrow" size={18} />
        </Link></li>)}</ul>
      </aside>
    </div></section>

    <section className="block" aria-labelledby="explore"><div className="wrap">
      <div className="section-head"><div><h2 id="explore">Explore Spanforge</h2>
        <p>Regulation, frameworks, research and practical tools, organised around the decisions governance teams actually make.</p></div>
        <Link className="text-link" href="/knowledge">Browse the full library<Icon name="arrow" size={16} /></Link>
      </div>
      <div className="centre-grid">{centres.map(({ href, title, summary, count }) => <Link key={href} className="centre-card" href={href} data-section={href.split('/')[1]}>
        <h3>{title}</h3><p>{summary}</p>
        <span className="centre-foot">{href === '/advisory' ? 'How we can help' : countLabel(count, href)}<Icon name="arrow" size={16} /></span>
      </Link>)}</div>
    </div></section>

    {recent.length > 0 && <section className="block tinted" aria-labelledby="recent"><div className="wrap">
      <div className="section-head"><div><h2 id="recent">Recently published</h2>
        <p>New and updated guidance, reviewed and dated.</p></div>
        <Link className="text-link" href="/search">Search everything<Icon name="arrow" size={16} /></Link>
      </div>
      <div className="grid">{recent.map(item => <Card key={item.id} href={item.href} title={item.title} summary={item.summary} heading="h3" cta="Read"
        label={<>{item.typeLabel} · <Dates date={item.publishedAt} /></>} />)}</div>
    </div></section>}

    {(guide || course) && <section className="block" aria-labelledby="featured"><div className="wrap">
      <div className="section-head"><h2 id="featured">Featured knowledge</h2></div>
      <div className="feature-grid">
        {guide && <Feature item={guide} label="Regulatory guide" />}
        {course && <Feature item={course} label="Learning path" />}
      </div>
    </div></section>}

    {research && <section className="block" aria-labelledby="research"><div className="wrap">
      <div className="section-head"><h2 id="research">Research &amp; analysis</h2>
        <Link className="text-link" href="/research">All research<Icon name="arrow" size={16} /></Link></div>
      <div className="feature-grid">
        <Feature item={research} label={research.type || research.typeLabel} />
        <div className="feature"><p className="eyebrow">Method</p><h3>Method and sources</h3><p>{research.sections.find(([name]) => name === 'Method')?.[1]}</p>
          <Link className="text-link" href={research.href + '#references'}>See the references<Icon name="arrow" size={16} /></Link></div>
      </div>
    </div></section>}

    <section className={'block' + (research ? ' tinted' : '')} aria-labelledby="how-we-work"><div className="wrap">
      <div className="section-head"><div><h2 id="how-we-work">How we work</h2>
        <p>Spanforge is an independent initiative. Our editorial standards are public.</p></div>
        <Link className="text-link" href="/about#editorial">Read our editorial standards<Icon name="arrow" size={16} /></Link>
      </div>
      <ul className="principles">{principles.map(item => <li key={item.title}>
        <span className="role-icon"><Icon name={item.icon} size={20} /></span><h3>{item.title}</h3><p>{item.text}</p>
      </li>)}</ul>
    </div></section>

    <section className="cta-band" aria-labelledby="advisory-cta"><div className="wrap cta-inner">
      <div><p className="eyebrow">Advisory</p><h2 id="advisory-cta">Applying this inside your organisation?</h2>
        <p>Independent briefings, workshops and readiness reviews for leaders and the teams responsible for AI governance.</p></div>
      <div className="actions"><Link className="button on-dark" href="/advisory">Explore advisory</Link><Link className="button outline-dark" href="/contact">Get in touch</Link></div>
    </div></section>
  </>
}
