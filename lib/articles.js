import fs from 'node:fs'
import path from 'node:path'
import { editorialPreview, visible } from './publication.js'

const formats = {
  csv: ['CSV', 'text/csv; charset=utf-8'],
  pdf: ['PDF', 'application/pdf'],
  xlsx: ['XLSX', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'],
}

export function readArticles(root = 'content') {
  const directory = path.join(process.cwd(), root, 'articles')
  if (!fs.existsSync(directory)) return []
  const paths = fs.readdirSync(directory)
  return paths.filter(file => file.endsWith('.json')).map(file => {
    const meta = JSON.parse(fs.readFileSync(path.join(directory, file), 'utf8'))
    const markdown = fs.readFileSync(path.join(directory, file.replace(/\.json$/, '.md')), 'utf8')
    const files = !visible(meta, editorialPreview) ? [] : (meta.files || []).map(({ name, label }) => {
      if (!/^[a-z0-9][a-z0-9-]*\.(csv|pdf|xlsx)$/.test(name) || !label) throw new Error(meta.id + ': invalid attachment')
      const [format, mime] = formats[name.split('.').pop()]
      const body = fs.readFileSync(path.join(process.cwd(), root, 'files', name))
      if (!body.length || (format === 'PDF' && !body.subarray(0, 5).equals(Buffer.from('%PDF-')))
        || (format === 'XLSX' && !body.subarray(0, 4).equals(Buffer.from([0x50, 0x4b, 0x03, 0x04])))) {
        throw new Error(meta.id + ': invalid file content for ' + name)
      }
      return { name, label, format, mime, bytes: body.length, body }
    })
    return { ...meta, files, markdown }
  })
}
