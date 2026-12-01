import { description } from '../lib/config'

export default function manifest() {
  return {
    name: 'Spanforge — AI Governance, Risk & Compliance',
    short_name: 'Spanforge',
    description,
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#101e30',
    icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }, { src: '/apple-icon', sizes: '180x180', type: 'image/png' }],
  }
}
