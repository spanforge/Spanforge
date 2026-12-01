import { ImageResponse } from 'next/og'

export const alt = 'Spanforge — AI governance, risk and compliance knowledge'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '72px 80px', background: '#101e30', color: '#fff', fontFamily: 'Georgia, serif' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <svg width="64" height="58" viewBox="0 0 36 32" fill="none" stroke="#fff" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 25h30M6 25v-8L18 7l12 10v8" /><path d="M9 21h18m-9-5v9" stroke="#92d2c8" />
        </svg>
        <div style={{ fontSize: 52, fontWeight: 700 }}>Spanforge</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.1, letterSpacing: -1 }}>The knowledge to govern AI.</div>
        <div style={{ fontSize: 32, color: '#c3cdd8', fontFamily: 'sans-serif' }}>Independent learning, research and advisory for AI governance, risk and compliance.</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 26, color: '#92d2c8', fontFamily: 'sans-serif', letterSpacing: 2, textTransform: 'uppercase' }}>
        <div style={{ width: 48, height: 4, background: '#92d2c8' }} />Understand. Govern. Assure.
      </div>
    </div>,
    size,
  )
}
