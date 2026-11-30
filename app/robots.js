import { base, productionIndex } from '../lib/config'
export default function robots() {
  return productionIndex
    ? { rules: { userAgent: '*', allow: '/' }, sitemap: base + '/sitemap.xml' }
    : { rules: { userAgent: '*', allow: '/' } }
}
