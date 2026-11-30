import { downloads } from '../../../lib/downloads'

export const dynamicParams = false
export function generateStaticParams() {
  return Object.keys(downloads).map(file => ({ file }))
}

export async function GET(_request, { params }) {
  const { file } = await params
  const item = Object.hasOwn(downloads, file) ? downloads[file] : null
  if (!item) return new Response('File not found', { status: 404 })
  return new Response(item.body, {
    headers: {
      'Content-Type': item.mime,
      'Content-Length': String(item.bytes),
      'Content-Disposition': 'attachment; filename="' + item.name + '"',
    },
  })
}
