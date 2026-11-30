import { base, pages } from '../lib/site'
import { editorialPreview } from '../lib/publication'
export default function sitemap() {
  if (editorialPreview) return []
  return [{ url: base + '/' }, ...Object.values(pages).filter(page => !page.noindex).map(page => ({
    url: base + page.href, lastModified: page.updatedAt || page.reviewedAt || page.publishedAt,
  }))]
}
