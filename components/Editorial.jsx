import Link from 'next/link'
import { base } from '../lib/site'

const symbols = { book: '▤', library: '▥', research: '◈', files: '▧', dialog: '◫' }

export function Icon({ name }) {
  return <span aria-hidden="true" className="card-icon">{symbols[name]}</span>
}

export function Button({ href, children, secondary = false }) {
  return <Link href={href} className={secondary ? 'button secondary' : 'button'}>{children}</Link>
}

export function Card({ href, title, summary, label, icon, note, heading: Heading = 'h2' }) {
  return <Link className="card" href={href}>
    {icon && <Icon name={icon} />}
    {label && <span className="card-label">{label}</span>}
    <Heading>{title}</Heading><p>{summary}</p>{note && <p className="search-match">{note}</p>}
  </Link>
}

export function Grid({ children, variant = '' }) {
  return <div className={'grid ' + variant}>{children}</div>
}

export function Block({ title, label, href, linkText, children, variant = '' }) {
  return <section className={'block ' + variant}><div className="wrap">
    <div className="section-head"><div>{label && <p className="eyebrow">{label}</p>}<h2>{title}</h2></div>
      {href && <Link className="text-link" href={href}>{linkText}</Link>}</div>
    {children}
  </div></section>
}

export function PageTop({ title, summary, crumbs, label }) {
  return <header className="page-top"><div className="wrap">
    <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link>
      {crumbs?.map(([href, name]) => <span key={href}><span aria-hidden="true">/</span><Link href={href}>{name}</Link></span>)}
      <span aria-current="page">{title}</span>
    </nav>
    {label && <p className="eyebrow">{label}</p>}
    <h1>{title}</h1><p className="intro">{summary}</p>
  </div></header>
}

export function Sections({ items }) {
  return items.map(([title, body]) => <section key={title}><h2>{title}</h2>
    {Array.isArray(body) ? <ul className="action-list">{body.map(point => <li key={point}>{point}</li>)}</ul> : <p>{body}</p>}
  </section>)
}

export function Sources({ sources }) {
  return <section className="sources"><h2>References</h2><ul>{sources.map(([name, url]) => <li key={url}><a href={url}>{name}</a></li>)}</ul></section>
}

export function Dates({ date }) {
  return <time dateTime={date}>{new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(date))}</time>
}

export function StructuredData({ item, crumbs }) {
  const trail = [['/', 'Home'], ...(crumbs || []), [item.href, item.title]]
  const graph = [{ '@type': 'BreadcrumbList', itemListElement: trail.map(([href, name], index) => ({
    '@type': 'ListItem', position: index + 1, name, item: base + href,
  })) }]
  if (['guide', 'publication', 'lesson'].includes(item.kind)) {
    graph.push({ '@type': 'Article', headline: item.title, description: item.summary, mainEntityOfPage: base + item.href,
      author: { '@type': 'Organization', name: 'Spanforge' }, datePublished: item.date, dateModified: item.revised || item.reviewed })
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c') }} />
}
