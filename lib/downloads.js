import { resources } from '../content/resources'
import { readinessExample } from '../content/practitioner-case'
import { editorialPreview, visible } from './publication'
import { readArticles } from './articles'

function csvFile(slug, rows, label) {
  const body = '\ufeff' + rows.map(row => row.map(cell => '"' + cell.replaceAll('"', '""') + '"').join(',')).join('\r\n') + '\r\n'
  return { name: slug + '.csv', format: 'CSV', bytes: Buffer.byteLength(body), mime: 'text/csv; charset=utf-8', body, label }
}

export function resourceFiles(item) {
  if (!visible(item, editorialPreview)) return []
  const headers = item.rows.map(([field]) => field)
  const rows = item.register ? [headers] : [
    ['Field', 'Instructions', 'Illustrative example', 'Your response'],
    ...item.rows.map(row => [...row, '']),
  ]
  const files = [csvFile(item.slug, rows, 'Download CSV template')]
  if (item.register) files.push(
    csvFile(item.slug + '-example', [headers, item.rows.map(([, , example]) => example)], 'Download completed example'),
    csvFile(item.slug + '-field-guide', [['Field', 'What to record'], ...item.rows.map(([field, prompt]) => [field, prompt])], 'Download field guide'),
  )
  if (item.slug === 'readiness-checklist') files.push(
    csvFile(item.slug + '-example', [['Review area', 'Status', 'Decision evidence'], ...readinessExample], 'Download completed example'),
  )
  return files
}

const files = [...resources.flatMap(resourceFiles), ...readArticles().flatMap(item => item.files)]
export const downloads = Object.fromEntries(files.map(download => [download.name, download]))
if (Object.keys(downloads).length !== files.length) throw new Error('Duplicate download filename')
