'use client'

import { useState } from 'react'
import { Icon } from './Icons'

export default function Glossary({ entries }) {
  const [query, setQuery] = useState('')
  const needle = query.trim().toLowerCase()
  const results = entries.filter(entry => (entry.title + ' ' + entry.summary).toLowerCase().includes(needle))
  return <>
    <form className="search-panel" role="search" aria-label="Search glossary" onSubmit={event => event.preventDefault()}>
      <label>Find a term<span className="search-field"><Icon name="search" size={18} />
        <input type="search" value={query} placeholder="e.g. deployer" autoComplete="off" onChange={event => setQuery(event.target.value)} /></span></label>
    </form>
    <p className="article-meta mt-3" role="status">{results.length ? results.length + (results.length === 1 ? ' term' : ' terms') : 'No terms match your search.'}</p>
    <dl className="glossary">{results.map(entry => <div className="glossary-entry" id={entry.href.split('#')[1]} key={entry.id}>
      <dt>{entry.title}</dt><dd>{entry.summary}</dd>
      {entry.related?.length > 0 && <dd className="article-meta">Related: {entry.related.map((term, index) => <span key={term.id}>
        {index > 0 && ' · '}<a href={term.href} onClick={() => setQuery('')}>{term.title}</a>
      </span>)}</dd>}
    </div>)}</dl>
  </>
}
