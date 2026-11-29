import { resources } from '../../../content/resources'
import { readinessExample } from '../../../content/practitioner-case'

const files = resources.flatMap(item => {
  const template = item.register ? [item.rows.map(([field]) => field)] : [
    ['Field', 'Instructions', 'Illustrative example', 'Your response'],
    ...item.rows.map(row => [...row, '']),
  ]
  const formats = [[item.slug + '.csv', template]]
  if (item.register) formats.push(
    [item.slug + '-example.csv', [...template, item.rows.map(([, , example]) => example)]],
    [item.slug + '-field-guide.csv', [['Field', 'What to record'], ...item.rows.map(([field, prompt]) => [field, prompt])]],
  )
  if (item.slug === 'readiness-checklist') formats.push(
    [item.slug + '-example.csv', [['Review area', 'Status', 'Decision evidence'], ...readinessExample]],
  )
  return formats
})

export const dynamicParams = false
export function generateStaticParams() {
  return files.map(([file]) => ({ file }))
}

function csvCell(value) {
  return '"' + value.replaceAll('"', '""') + '"'
}

export function GET(_request, { params }) {
  const download = files.find(([file]) => params.file === file)
  if (!download) return new Response('Template not found', { status: 404 })
  const [filename, rows] = download
  return new Response('\ufeff' + rows.map(row => row.map(csvCell).join(',')).join('\r\n') + '\r\n', {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="' + filename + '"',
    },
  })
}
