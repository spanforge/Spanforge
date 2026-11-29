'use client'

import { useState } from 'react'
import { Card, Grid } from './Editorial'

export default function KnowledgeIndex({ entries }) {
  const [query, setQuery] = useState('')
  const [jurisdiction, setJurisdiction] = useState('')
  const [topic, setTopic] = useState('')
  const [type, setType] = useState('')
  const [expanded, setExpanded] = useState(false)
  const jurisdictions = [...new Set(entries.map(entry => entry.jurisdiction).filter(Boolean))].sort()
  const topics = [...new Set(entries.flatMap(entry => entry.topics))].sort()
  const types = [...new Set(entries.map(entry => entry.type))].sort()
  const terms = query.toLowerCase().match(/[\p{L}\p{N}]+/gu) || []
  const active = [jurisdiction, topic, type].filter(Boolean).length

  const results = entries.flatMap(entry => {
    if (entry.type === 'Glossary term' && !terms.length && type !== 'Glossary term') return []
    if ((jurisdiction && entry.jurisdiction !== jurisdiction) || (topic && !entry.topics.includes(topic))
      || (type && entry.type !== type)) return []
    const matches = entry.search.filter(([, text]) => terms.some(term => text.toLowerCase().includes(term)))
    if (!terms.every(term => matches.some(([, text]) => text.toLowerCase().includes(term)))) return []
    return [{ ...entry, match: matches.find(([, text]) => terms.every(term => text.toLowerCase().includes(term))) || matches[0] }]
  })

  return <>
    <form className="filters search-panel" role="search" onSubmit={event => event.preventDefault()}>
      <label>Search knowledge<input type="search" placeholder="Try human oversight" value={query} onChange={event => setQuery(event.target.value)} /></label>
      <button className="filter-toggle" type="button" aria-expanded={expanded} aria-controls="knowledge-options" onClick={() => setExpanded(!expanded)}>Filters{active > 0 && ' (' + active + ')'}</button>
      <div id="knowledge-options" className={'filter-options' + (expanded ? ' expanded' : '')}>
        <label>Jurisdiction<select value={jurisdiction} onChange={event => setJurisdiction(event.target.value)}>
          <option value="">All jurisdictions</option>{jurisdictions.map(value => <option key={value}>{value}</option>)}</select></label>
        <label>Topic<select value={topic} onChange={event => setTopic(event.target.value)}>
          <option value="">All topics</option>{topics.map(value => <option key={value}>{value}</option>)}</select></label>
        <label>Document type<select value={type} onChange={event => setType(event.target.value)}>
          <option value="">All types</option>{types.map(value => <option key={value}>{value}</option>)}</select></label>
      </div>
    </form>
    <div className="search-status">
      <p className="results" aria-live="polite">{results.length ? results.length + (results.length === 1 ? ' result' : ' results') : 'No results match your search and filters.'}</p>
      {(active > 0 || query) && <button className="clear-filters" type="button" onClick={() => {
        setQuery(''); setJurisdiction(''); setTopic(''); setType('')
      }}>Clear search and filters</button>}
    </div>
    <Grid>{results.map(entry => <Card key={entry.href} {...entry}
      label={[entry.type, entry.jurisdiction].filter(Boolean).join(' · ')}
      note={entry.match && 'Match in ' + entry.match[0]} />)}</Grid>
  </>
}
