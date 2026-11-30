import Link from 'next/link'
import { base } from '../lib/config'
import { anchorId, categoryPages, nav, pages, relatedContent } from '../lib/site'
import { Bookmark, ReadingControls } from './LocalTools'

export function Button({ href, children, secondary = false }) {
  return <Link href={href} className={secondary ? 'button secondary' : 'button'}>{children}</Link>
}

export function Card({ href, title, summary, label, heading: Heading = 'h2' }) {
  return <Link className="card" href={href}>
    {label && <span className="card-label">{label}</span>}
    <Heading>{title}</Heading><p>{summary}</p>
  </Link>
}

export function Grid({ children, variant = '' }) {
  return <div className={'grid ' + variant}>{children}</div>
}

function Breadcrumb({ title, crumbs }) {
  return <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link>
    {crumbs?.map(([href, name]) => <span key={href}><span aria-hidden="true">/</span><Link href={href}>{name}</Link></span>)}
    <span aria-current="page">{title}</span>
  </nav>
}

export function PageTop({ title, summary, crumbs, label }) {
  return <header className="page-top"><div className="wrap">
    <Breadcrumb {...{ title, crumbs }} />
    {label && <p className="eyebrow">{label}</p>}
    <h1>{title}</h1><p className="intro">{summary}</p>
  </div></header>
}

export function Sections({ items, citations = {} }) {
  return items.map(([title, body]) => {
    const id = anchorId(title)
    return <section key={title} id={id}><h2>{title}</h2>
      {Array.isArray(body) ? <ul className="action-list">{body.map(point => <li key={point}>{point}</li>)}</ul> : <p>{body}</p>}
      {citations[id]?.map(({ source, locator, backlink }) => <Citation key={backlink} {...{ source, locator, backlink }} />)}
    </section>
  })
}

export function Citation({ source, locator, backlink }) {
  return <a className="inline-citation" id={backlink} href={'#cite-' + source.id}>{source.title}{locator && ' · ' + locator}</a>
}

export function Sources({ sources, backlinks = {} }) {
  if (!sources?.length) return null
  return <section className="sources" id="references"><h2>References</h2><ol>{sources.map(source => {
    const { id, title, url, publisher, locator, edition, accessedAt } = source
    return <li key={id} id={'cite-' + id}><a href={url}>{title}</a>
      <div className="article-meta">{[publisher, edition, locator].filter(Boolean).join(' · ')}
        {accessedAt && <> · Accessed <Dates date={accessedAt} /></>}</div>
      {backlinks[id]?.map(({ backlink, locator }, index) => <div key={backlink}>
        <a href={'#' + backlink}>Return to citation{locator ? ' (' + locator + ')' : ' ' + (index + 1)}</a>
      </div>)}
    </li>
  })}</ol></section>
}

export function Dates({ date }) {
  return <time dateTime={date}>{new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(date))}</time>
}

function SectionLinks({ item, compact }) {
  const firstSegment = '/' + item.href.split('/')[1]
  const section = nav.find(([href]) => href === firstSegment)
  if (!section) return null
  const children = firstSegment === '/knowledge' ? categoryPages.map(({ href, title }) => [href, title])
    : Object.values(pages).filter(page => page.href.startsWith(firstSegment + '/') && page.href.split('/').length === 3)
      .map(page => [page.href, page.title])
  const links = <nav aria-label="Section navigation" className="knowledge-sections">
    {!compact && <p>{section[1]}</p>}
    <ul>{[section, ...children].map(([href, label]) => <li key={href}><Link href={href} aria-current={href === item.href ? 'page' : undefined}>{label}</Link></li>)}</ul>
  </nav>
  return compact ? <details className="section-mobile"><summary>{section[1]} section navigation</summary>{links}</details> : links
}

function Contents({ headings, compact = false }) {
  const list = <nav aria-label="On this page"><ul>{headings.map(([id, title]) => <li key={id}><a href={'#' + id}>{title}</a></li>)}</ul></nav>
  if (!headings.length) return null
  return compact
    ? <details className="article-disclosure article-contents-mobile"><summary>On this page</summary>{list}</details>
    : <div className="article-contents article-disclosure"><p>On this page</p>{list}</div>
}

export function ArticleShell({ item, crumbs, label, headings = [], children, bookmarked = true }) {
  const related = relatedContent(item)
  const allHeadings = [...new Map([...headings, ...(item.changes?.length ? [['version-history', 'Version history']] : []),
    ...(related.length ? [['related', 'Related knowledge']] : [])]).entries()]
  return <div className="wrap article-layout">
    <div className="article-main">
      <header className="article-header" data-template={item.template}>
        <Breadcrumb title={item.title} crumbs={crumbs} />
        <p className="eyebrow">{label || item.typeLabel}</p>
        <h1>{item.title}</h1><p className="intro">{item.summary}</p>
        <div className="entry-meta">
          {item.authors?.length > 0 && <span>By {item.authors.join(', ')}</span>}
          {item.reviewers?.length > 0 && <span>Reviewed by {item.reviewers.join(', ')}</span>}
          {item.publishedAt && <span>Published <Dates date={item.publishedAt} /></span>}
          {item.reviewedAt && <span>Reviewed <Dates date={item.reviewedAt} /></span>}
          {item.updatedAt && item.updatedAt !== item.publishedAt && <span>Updated <Dates date={item.updatedAt} /></span>}
          {item.version && <span>Version {item.version}</span>}
        </div>
        {item.status && item.status !== 'published' && <p className="article-note">Editorial preview · {item.status.replace('-', ' ')} · Awaiting publication</p>}
      </header>
      <SectionLinks item={item} compact />
      <Contents headings={allHeadings} compact />
      <div className="article-tools"><ReadingControls />{bookmarked && <Bookmark id={item.id} />}</div>
      {children}
      {item.changes?.length > 0 && <section className="prose related" id="version-history"><h2>Version history</h2>
        <ul>{item.changes.map(change => <li key={change.version + change.date}><Dates date={change.date} /> · {change.version} · {change.summary}</li>)}</ul>
      </section>}
      {related.length > 0 && <section className="related" id="related"><h2>Related knowledge</h2><ul>{related.map(other =>
        <li key={other.id}><Link href={other.href}>{other.title}</Link> · <span className="article-meta">{other.typeLabel}</span></li>
      )}</ul></section>}
      <p className="article-follow-up"><Link href="/contact#corrections">Request a correction</Link></p>
    </div>
    <aside className="article-left" aria-label="Section links"><SectionLinks item={item} /></aside>
    <aside className="article-right" aria-label="Article contents"><Contents headings={allHeadings} /></aside>
  </div>
}

export function StructuredData({ item, crumbs }) {
  const trail = [['/', 'Home'], ...(crumbs || []), [item.href, item.title]]
  const graph = [{ '@type': 'BreadcrumbList', itemListElement: trail.map(([href, name], index) => ({
    '@type': 'ListItem', position: index + 1, name, item: base + href,
  })) }]
  if (item.status === 'published' && ['guide', 'publication', 'lesson', 'article'].includes(item.kind)) {
    graph.push({ '@type': 'Article', headline: item.title, description: item.summary, mainEntityOfPage: base + item.href,
      author: item.authors.map(name => ({ '@type': name === 'Spanforge' ? 'Organization' : 'Person', name })),
      datePublished: item.publishedAt, dateModified: item.updatedAt })
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c') }} />
}
