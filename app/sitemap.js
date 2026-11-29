import { base, pages } from '../lib/site'
export default function sitemap() {
  return [{ url: base + '/' }, ...Object.values(pages).map(page => ({
    url: base + page.href, lastModified: page.revised || page.reviewed || page.date,
  }))]
}
