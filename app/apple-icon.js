import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#101e30' }}>
      <svg width="120" height="120" viewBox="0 0 48 48" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 32h30M12 32v-8l12-10 12 10v8" stroke="#f7f6f2" /><path d="M15 28h18m-9-5v9" stroke="#92d2c8" />
      </svg>
    </div>,
    size,
  )
}
