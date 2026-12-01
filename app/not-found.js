import Link from 'next/link'
import { PageTop } from '../components/Editorial'
import { Icon } from '../components/Icons'

const destinations = [['/learn', 'Learning paths'], ['/knowledge', 'Knowledge Library'], ['/resources', 'Templates and tools'], ['/contact', 'Contact Spanforge']]

export default function NotFound() {
  return <>
    <PageTop label="Error 404" title="We couldn’t find that page" summary="It may have moved, been renamed or retired. Try searching the library, or start from one of these sections." />
    <div className="wrap content-pad">
      <form action="/search" className="hero-search not-found-search" role="search">
        <label className="visually-hidden" htmlFor="not-found-search">Search Spanforge</label>
        <span className="search-icon"><Icon name="search" size={20} /></span>
        <input id="not-found-search" type="search" name="q" placeholder="Search the library…" autoComplete="off" />
        <button className="button" type="submit">Search</button>
      </form>
      <ul className="chip-list mt-5">{destinations.map(([href, label]) => <li key={href}><Link className="chip" href={href}>{label}</Link></li>)}</ul>
      <div className="actions"><Link className="button secondary" href="/"><Icon name="arrowLeft" size={16} />Back to home</Link></div>
    </div>
  </>
}
