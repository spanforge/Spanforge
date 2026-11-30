import Link from 'next/link'
import { centres, pages } from '../lib/site'
import { description } from '../lib/config'
import { Dates } from '../components/Editorial'

export const metadata = {
  alternates: { canonical: '/' },
  openGraph: { title: 'Spanforge | AI Governance, Risk & Compliance', url: '/', description },
}

const featuredGuides = [
  '/knowledge/regulations/eu-ai-act',
  '/knowledge/standards/iso-42001',
  '/knowledge/standards/nist-ai-rmf',
].map(path => pages[path]).filter(item => item?.status === 'published')

function Feature({ item, label }) {
  return <article className="feature">
    <p className="eyebrow">{label}</p>
    <h3><Link href={item.href}>{item.title}</Link></h3>
    <p>{item.summary}</p>
    {item.reviewedAt && <p className="article-meta">Reviewed <Dates date={item.reviewedAt} /></p>}
  </article>
}

export default function Home() {
  const guide = featuredGuides[0]
  const approved = path => pages[path]?.status === 'published' ? pages[path] : undefined
  const course = approved('/learn/ai-governance-practitioner')
  const research = approved('/research/governance-evidence-across-frameworks')
  const feature = guide || course || research
  return <>
    <section className="home-hero"><div className="wrap hero-layout"><div>
      <p className="eyebrow">Independent knowledge &amp; research</p>
      <h1>The knowledge to govern AI.</h1>
      <p className="intro">Explore regulations, understand emerging risks and develop practical governance capabilities.</p>
      <form action="/search" className="hero-search" role="search">
        <label className="visually-hidden" htmlFor="home-search">Search Spanforge</label>
        <input id="home-search" type="search" name="q" placeholder="Search the library…" />
        <button className="button" type="submit">Search</button>
      </form>
      {featuredGuides.length > 0 && <p className="explore-links"><span>Explore</span>{featuredGuides.map(item => <Link key={item.id} href={item.href}>{item.slug === 'nist-ai-rmf' ? 'NIST AI RMF' : item.title}</Link>)}</p>}
    </div><aside className="hero-feature" aria-label={feature ? 'Featured knowledge' : 'About Spanforge'}>
      <p className="eyebrow">{feature ? feature.typeLabel : 'Independent initiative'}</p>
      <h2>{feature ? <Link href={feature.href}>{feature.title}</Link> : 'Understand. Govern. Assure.'}</h2>
      <p>{feature ? feature.summary : 'Spanforge is an independent initiative from Sriram Advisory focused on AI governance, risk and compliance.'}</p>
      {!feature && <Link href="/about#editorial">Read our editorial standards</Link>}
    </aside>
    </div></section>

    <section className="block"><div className="wrap">
      <h2>Explore Spanforge</h2>
      <div className="centre-grid">{centres.map(({ href, title, summary }) => <article key={href} data-section={href.split('/')[1]}>
        <h3><Link href={href}>{title}</Link></h3><p>{summary}</p>
      </article>)}</div>
    </div></section>

    {(guide || course) && <section className="block editorial-band"><div className="wrap">
      <h2>Featured knowledge</h2>
      <div className="editorial-features">
        {guide && <Feature item={guide} label="Regulatory guide" />}
        {course && <Feature item={course} label="Introductory learning path" />}
      </div>
    </div></section>}

    {research && <section className="block"><div className="wrap">
      <h2>Research &amp; analysis</h2>
      <div className="editorial-features">
        <Feature item={research} label={research.type} />
        <div className="feature"><h3>Method and sources</h3><p>{research.sections.find(([name]) => name === 'Method')?.[1]}</p>
          <Link href={research.href + '#references'}>See the references</Link></div>
      </div>
    </div></section>}
  </>
}
