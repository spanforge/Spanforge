'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { fields, fits, getResults, prepareSearch, words } from '../lib/search'
import { Icon } from './Icons'

const pageSize = 12
const suggestions = ['EU AI Act', 'Human oversight', 'Risk register', 'ISO 42001', 'NIST AI RMF']

function readUrl() {
  const parameters = new URLSearchParams(window.location.search)
  const page = Number(parameters.get('page'))
  return { query: parameters.get('q') || '', filters: Object.fromEntries(fields.flatMap(([key]) =>
    parameters.get(key) ? [[key, parameters.get(key)]] : [])), page: Number.isSafeInteger(page) && page > 0 ? page : 1 }
}

function Highlight({ text, query }) {
  const terms = words(query)
  if (!terms.length) return text
  const pattern = new RegExp('(' + terms.join('|') + ')', 'giu')
  return text.split(pattern).map((part, index) => index % 2 ? <mark key={index}>{part}</mark> : part)
}

export default function KnowledgeIndex({ entries, global = false, heading = 'Results' }) {
  const [state, setState] = useState({ query: '', filters: {}, page: 1 })
  const [expanded, setExpanded] = useState(false)
  useEffect(() => {
    const sync = () => setState(readUrl())
    sync()
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  function update(newState, push = false) {
    setState(newState)
    const parameters = new URLSearchParams()
    if (newState.query.trim()) parameters.set('q', newState.query.trim())
    for (const [key, value] of Object.entries(newState.filters)) if (value) parameters.set(key, value)
    if (newState.page > 1) parameters.set('page', String(newState.page))
    const search = parameters.toString()
    window.history[push ? 'pushState' : 'replaceState'](null, '', window.location.pathname + (search ? '?' + search : ''))
  }

  const { query, filters, page } = state
  const index = useMemo(() => prepareSearch(entries), [entries])
  const matched = useMemo(() => getResults(index, query), [index, query])

  if (!entries.length) return <section className="empty-state" aria-label="Nothing published yet">
    <span className="role-icon"><Icon name="layers" size={20} /></span>
    <h2>{global ? 'The library is being prepared' : 'Nothing published here yet'}</h2>
    <p>New guides, lessons and templates are going through editorial review. Reviewed material will appear here, and in search, as soon as it is published.</p>
    <div className="actions"><Link className="button secondary" href="/about#editorial">How we review content</Link><Link className="button secondary" href="/contact">Suggest a topic</Link></div>
  </section>

  const options = fields.map(([key, label]) => {
    const values = [...new Set(entries.flatMap(entry => entry.facets[key]))].sort()
    return { key, label, values: filters[key] && !values.includes(filters[key]) ? [...values, filters[key]] : values }
  }).filter(({ values }) => values.length > 0)
  const results = matched.filter(({ entry }) => fits(entry, filters))
  const maxPage = Math.max(1, Math.ceil(results.length / pageSize))
  const activePage = Math.min(page, maxPage)
  const activeFilters = Object.entries(filters).filter(([, value]) => value)
  const active = activeFilters.length
  const filtering = active > 0 || query.trim()
  const clear = () => update({ query: '', filters: {}, page: 1 }, true)
  const removeFilter = key => update({ ...state, filters: { ...filters, [key]: '' }, page: 1 }, true)

  function paginate(next) {
    update({ ...state, page: next }, true)
    document.getElementById('result-heading')?.focus()
  }

  return <div className="discovery">
    <form className="search-panel" role="search" aria-label={global ? 'Search all content' : 'Search this section'} onSubmit={event => event.preventDefault()}>
      <label>Search {global ? 'Spanforge' : 'this section'}
        <span className="search-field"><Icon name="search" size={18} />
          <input id={global ? 'site-search-input' : undefined} type="search" placeholder="Try “human oversight”" value={query} autoComplete="off"
            onChange={event => update({ ...state, query: event.target.value, page: 1 })} /></span>
      </label>
      {options.length > 0 && <button className="filter-toggle button secondary small" type="button" aria-expanded={expanded} aria-controls="knowledge-options"
        onClick={() => setExpanded(!expanded)}>Filters{active > 0 ? ' (' + active + ')' : ''}</button>}
      {options.length > 0 && <div id="knowledge-options" className={'filter-options' + (expanded ? ' expanded' : '')}>
        {options.map(({ key, label, values }) => <label key={key}>{label}
          <select value={filters[key] || ''} onChange={event => update({
            ...state, filters: { ...filters, [key]: event.target.value }, page: 1,
          }, true)}>
            <option value="">All</option>
            {values.map(value => <option key={value} value={value}>{value} ({matched.filter(({ entry }) => fits(entry, filters, key) && entry.facets[key].includes(value)).length})</option>)}
          </select>
        </label>)}
      </div>}
      {active > 0 && <div className="active-filters" aria-label="Active filters">
        {activeFilters.map(([key, value]) => <button key={key} type="button" className="chip" onClick={() => removeFilter(key)}
          aria-label={'Remove the ' + value + ' filter'}>{value}<Icon name="close" size={14} /></button>)}
      </div>}
    </form>
    <div className="search-status">
      <div><h2 id="result-heading" tabIndex={-1}>{heading}</h2><p role="status">{results.length ? results.length + (results.length === 1 ? ' result' : ' results') : filtering ? 'No results match your search and filters.' : 'No items yet.'}</p></div>
      {filtering && <button className="text-button" type="button" onClick={clear}>Clear search and filters</button>}
    </div>
    {!results.length && filtering && <div className="no-results">
      <p>Try a shorter term, check the spelling or remove a filter. Popular searches:</p>
      <ul className="chip-list suggestions">{suggestions.map(term => <li key={term}>
        <button type="button" className="chip" onClick={() => update({ query: term, filters: {}, page: 1 }, true)}>{term}</button>
      </li>)}</ul>
    </div>}
    <ul className="result-list">
      {results.slice((activePage - 1) * pageSize, activePage * pageSize).map(({ entry, excerpt, match }) => <li key={entry.id}>
        <span className="badge neutral">{entry.type}</span><h3><Link href={entry.href}><Highlight text={entry.title} query={query} /></Link></h3>
        <p><Highlight text={excerpt} query={query} /></p>{match && <p className="article-meta match">Match in {match}</p>}
      </li>)}
    </ul>
    {maxPage > 1 && <nav className="pagination" aria-label="Results pages">
      <button className="button secondary small" type="button" disabled={activePage === 1} onClick={() => paginate(activePage - 1)}><Icon name="arrowLeft" size={16} />Previous</button>
      <span>Page {activePage} of {maxPage}</span>
      <button className="button secondary small" type="button" disabled={activePage === maxPage} onClick={() => paginate(activePage + 1)}>Next<Icon name="arrow" size={16} /></button>
    </nav>}
  </div>
}
