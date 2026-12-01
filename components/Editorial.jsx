import { Fragment } from 'react'
import Link from 'next/link'
import { base } from '../lib/config'
import { anchorId, categoryPages, nav, pages, relatedContent } from '../lib/site'
import { Bookmark, ReadingControls } from './LocalTools'
import { Icon } from './Icons'
import { Toc } from './Toc'

export function Button({ href, children, secondary = false, className = '' }) {
  return <Link href={href} className={['button', secondary && 'secondary', className].filter(Boolean).join(' ')}>{children}</Link>
}

export function Card({ href, title, summary, label, heading: Heading = 'h2', cta = 'Open' }) {
  return <Link className="card" href={href}>
    {label && <span className="card-label">{label}</span>}
    <Heading>{title}</Heading>
    {summary && <p>{summary}</p>}
    <span className="card-foot" aria-hidden="true">{cta}<Icon name="arrow" size={16} /></span>
  </Link>
}

export function Grid({ children, variant = '' }) {
  return <div className={'grid ' + variant}>{children}</div>
}

export function EmptyState({ title = 'Nothing published here yet', children, actions = true, icon = 'layers' }) {
  return <section className="empty-state" aria-label={title}>
    <span className="role-icon"><Icon name={icon} size={20} /></span>
    <h2>{title}</h2>
    <p>{children || 'New material in this area is going through editorial review. Reviewed items will appear here as soon as they are published.'}</p>
    {actions && <div className="actions">
      <Button href="/search" secondary>Search the library</Button>
      <Link className="text-link" href="/about#editorial">How we review content<Icon name="arrow" size={16} /></Link>
    </div>}
  </section>
}

export function Breadcrumb({ title, crumbs }) {
  return <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link>
    {crumbs?.map(([href, name]) => <Fragment key={href}><span className="sep" aria-hidden="true">/</span><Link href={href}>{name}</Link></Fragment>)}
    <span className="sep" aria-hidden="true">/</span><span aria-current="page">{title}</span>
  </nav>
}

export function PageTop({ title, summary, crumbs, label, children }) {
  return <header className="page-top"><div className="wrap">
    {crumbs && <Breadcrumb {...{ title, crumbs }} />}
    {label && <p className="eyebrow">{label}</p>}
    <h1>{title}</h1>{summary && <p className="intro">{summary}</p>}
    {children}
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
      {backlinks[id]?.map(({ backlink, locator }, index) => <div key={backlink} className="article-meta">
        <a href={'#' + backlink}>Return to citation{locator ? ' (' + locator + ')' : ' ' + (index + 1)}</a>
      </div>)}
    </li>
  })}</ol></section>
}

export function Dates({ date }) {
  return <time dateTime={date}>{new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(date))}</time>
}

/** Labelled key facts shown under an article header. */
export function Facts({ items, chips }) {
  const rows = items.filter(([, value]) => value)
  if (!rows.length && !chips?.length) return null
  return <dl className="facts">
    {rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
    {chips?.length > 0 && <div className="facts-wide"><dt>Topics</dt><dd><ul className="chip-list">
      {chips.map(topic => <li key={topic}><Link className="chip" href={'/search?topic=' + encodeURIComponent(topic)}>{topic}</Link></li>)}
    </ul></dd></div>}
  </dl>
}

function SectionLinks({ item, compact }) {
  const firstSegment = '/' + item.href.split('/')[1]
  const section = nav.find(([href]) => href === firstSegment)
  if (!section) return null
  const sectionTitle = pages[firstSegment]?.title || section[1]
  const children = firstSegment === '/knowledge' ? categoryPages.map(({ href, title }) => [href, title])
    : Object.values(pages).filter(page => page.href.startsWith(firstSegment + '/') && page.href.split('/').length === 3)
      .map(page => [page.href, page.title])
  const current = href => href === item.href ? 'page' : item.href.startsWith(href + '/') ? 'true' : undefined
  const links = <nav aria-label="Section navigation" className="section-nav">
    {!compact && <p className="side-title">In this section</p>}
    <ul>
      <li><Link className="section-overview" href={firstSegment} aria-current={current(firstSegment) === 'page' ? 'page' : undefined}>{sectionTitle} overview</Link></li>
      {children.map(([href, label]) => <li key={href}><Link href={href} aria-current={current(href)}>{label}</Link></li>)}
    </ul>
  </nav>
  return compact ? <details className="disclosure section-mobile"><summary>Browse {sectionTitle}</summary>{links}</details> : links
}

function Contents({ headings, compact = false }) {
  if (!headings.length) return null
  return compact
    ? <details className="disclosure article-contents-mobile"><summary>On this page</summary><Toc headings={headings} /></details>
    : <div className="article-contents"><p className="side-title">On this page</p><Toc headings={headings} /></div>
}

export function ArticleShell({ item, crumbs, label, headings = [], children, bookmarked = true }) {
  const related = relatedContent(item)
  const allHeadings = [...new Map([...headings, ...(item.changes?.length ? [['version-history', 'Version history']] : []),
    ...(related.length ? [['related', 'Related knowledge']] : [])]).entries()]
  const authors = item.authors?.length ? item.authors.join(', ') : null
  return <div className="wrap article-layout">
    <div className="article-main">
      <header className="article-header" data-template={item.template}>
        <Breadcrumb title={item.title} crumbs={crumbs} />
        <p className="eyebrow">{label || item.typeLabel}</p>
        <h1>{item.title}</h1><p className="intro">{item.summary}</p>
        <div className="entry-meta">
          {authors && <span>By {authors}</span>}
          {item.reviewers?.length > 0 && <span>Reviewed by {item.reviewers.join(', ')}</span>}
          {item.publishedAt && <span><Icon name="calendar" size={15} />Published <Dates date={item.publishedAt} /></span>}
          {item.reviewedAt && <span>Reviewed <Dates date={item.reviewedAt} /></span>}
          {item.updatedAt && item.updatedAt !== item.publishedAt && <span>Updated <Dates date={item.updatedAt} /></span>}
          {item.nextReviewAt && <span>Next review <Dates date={item.nextReviewAt} /></span>}
          {item.version && <span>Version {item.version}</span>}
        </div>
        <div className="article-toolbar"><ReadingControls />{bookmarked && <Bookmark id={item.id} />}</div>
        {item.status && item.status !== 'published' && <p className="preview-banner" role="note">
          <strong>Editorial preview</strong> This {(item.typeLabel || 'item').toLowerCase()} is {item.status.replace('-', ' ')} and awaiting publication. It is not visible on the public site.
        </p>}
      </header>
      <SectionLinks item={item} compact />
      <Contents headings={allHeadings} compact />
      {children}
      {item.changes?.length > 0 && <section className="version-history" id="version-history"><h2>Version history</h2>
        <ul>{item.changes.map(change => <li key={change.version + change.date}><strong>Version {change.version}</strong> · <Dates date={change.date} /> · {change.summary}</li>)}</ul>
      </section>}
      {related.length > 0 && <section className="related" id="related"><h2>Related knowledge</h2><ul className="related-grid">{related.map(other =>
        <li key={other.id}><Link href={other.href}><span>{other.typeLabel}</span>{other.title}</Link></li>
      )}</ul></section>}
      <aside className="correction-note article-follow-up" aria-label="Corrections">
        <span>Spotted an error or an outdated reference?</span>
        <Link className="text-link" href="/contact#corrections">Request a correction<Icon name="arrow" size={16} /></Link>
      </aside>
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
