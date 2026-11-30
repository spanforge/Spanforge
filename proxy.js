import { timingSafeEqual } from 'node:crypto'
import { NextResponse } from 'next/server'

export function proxy(request) {
  const mode = process.env.VERCEL_ENV
  const editorial = process.env.SPANFORGE_BUILD_EDITORIAL === '1' || process.env.SPANFORGE_EDITORIAL_PREVIEW === '1'
  if (mode === 'production' && editorial) {
    return new NextResponse('Editorial preview is disabled in production.', { status: 503, headers: { 'Cache-Control': 'no-store' } })
  }
  if (!editorial && mode !== 'preview') return NextResponse.next()

  const hostname = request.headers.get('host')?.toLowerCase()
  if (!mode && process.env.SPANFORGE_LOCAL_PREVIEW === '1' && /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(hostname || '')) {
    const response = NextResponse.next()
    response.headers.set('Cache-Control', 'private, no-store')
    return response
  }
  const password = process.env.SPANFORGE_PREVIEW_PASSWORD
  const user = process.env.SPANFORGE_PREVIEW_USER || 'editor'
  if (password && !user.includes(':')) {
    const expected = Buffer.from('Basic ' + Buffer.from(user + ':' + password).toString('base64'))
    const actual = Buffer.from(request.headers.get('authorization') || '')
    if (actual.length === expected.length && timingSafeEqual(actual, expected)) {
      const response = NextResponse.next()
      response.headers.set('Cache-Control', 'private, no-store')
      response.headers.set('Vercel-CDN-Cache-Control', 'no-store')
      return response
    }
  }
  return new NextResponse('Preview access required.', { status: password ? 401 : 403,
    headers: { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow',
      ...(password ? { 'WWW-Authenticate': 'Basic realm="Spanforge editorial preview", charset="UTF-8"' } : {}) },
  })
}

export const config = { matcher: ['/((?!_next/static).*)'] }
