export const fields = [
  ['jurisdiction', 'Jurisdiction'], ['industry', 'Industry'], ['topic', 'Topic'], ['framework', 'Framework'],
  ['audience', 'Audience'], ['type', 'Document type'], ['difficulty', 'Difficulty'],
]

const fold = value => value.toLowerCase().normalize('NFKD').replace(/\p{M}/gu, '')
export const words = value => [...new Set(fold(value).match(/[\p{L}\p{N}]+/gu) || [])].slice(0, 12)

export function prepareSearch(entries) {
  return entries.map(entry => ({
    entry, title: fold(entry.title), summary: fold(entry.summary), keywords: fold((entry.keywords || []).join(' ')),
    taxonomy: fold(Object.values(entry.facets).flat().join(' ')),
    passages: entry.passages.map(([label, text]) => ({ label, text, normal: fold(label + ' ' + text) })),
  }))
}

export function getResults(index, query) {
  const terms = words(query)
  const phrase = terms.join(' ')
  return index.flatMap(({ entry, title, summary, keywords, taxonomy, passages }) => {
    if (!terms.length) return [{ entry, score: 0, excerpt: entry.summary }]
    let score = title === phrase ? 200 : title.includes(phrase) ? 100 : 0
    for (const term of terms) {
      if (title.includes(term)) score += 30
      else if (keywords.includes(term)) score += 18
      else if (taxonomy.includes(term)) score += 10
      else if (summary.includes(term)) score += 6
      else if (passages.some(passage => passage.normal.includes(term))) score += 1
      else return []
    }
    const match = passages.find(passage => terms.every(term => passage.normal.includes(term)))
      || passages.find(passage => terms.some(term => passage.normal.includes(term)))
    const showPassage = match && !terms.every(term => title.includes(term) || summary.includes(term))
    const start = showPassage ? Math.max(0, fold(match.text).indexOf(terms[0]) - 38) : 0
    return [{ entry, score, excerpt: showPassage
      ? (start ? '…' : '') + match.text.slice(start, start + 180).trim() + (match.text.length > start + 180 ? '…' : '')
      : entry.summary, match: showPassage ? match.label : null }]
  }).sort((a, b) => b.score - a.score)
}

export function fits(entry, filters, except) {
  return fields.every(([key]) => key === except || !filters[key] || entry.facets[key].includes(filters[key]))
}
