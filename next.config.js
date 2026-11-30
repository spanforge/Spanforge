const legacyGuides = {
  'eu-ai-act': 'regulations', gdpr: 'regulations', hipaa: 'regulations',
  'iso-42001': 'standards', 'nist-ai-rmf': 'standards', 'soc-2': 'standards',
}
const editorial = process.env.SPANFORGE_EDITORIAL_PREVIEW === '1'
if (process.env.VERCEL_ENV === 'production' && editorial) throw new Error('Production builds cannot include editorial preview content')

module.exports = {
  agentRules: false,
  env: { SPANFORGE_BUILD_EDITORIAL: editorial ? '1' : '0' },
  ...(process.env.SPANFORGE_PUBLIC_CHECK === '1' ? { distDir: '.next-public-check' } : {}),
  images: { unoptimized: true },
  async redirects() {
    return [
      { source: '/resources/guides', destination: '/knowledge', permanent: true },
      ...(editorial ? Object.entries(legacyGuides).map(([slug, category]) => ({
        source: '/resources/guides/' + slug, destination: '/knowledge/' + category + '/' + slug, permanent: true,
      })).concat([
        { source: '/standards', destination: '/knowledge/standards', permanent: true },
        { source: '/knowledge/frameworks', destination: '/knowledge/standards', permanent: true },
        { source: '/blog/six-questions', destination: '/research/six-questions-before-ai-kickoff', permanent: true },
      ]) : []),
    ]
  },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        ...(process.env.VERCEL_ENV === 'production' && process.env.SPANFORGE_PUBLISH_APPROVED === '1'
          ? [] : [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }]),
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        { key: 'Content-Security-Policy', value: [
          "default-src 'self'", "img-src 'self' data:", "style-src 'self' 'unsafe-inline'",
          "script-src 'self' 'unsafe-inline'" + (process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : ''),
          "base-uri 'self'", "frame-ancestors 'none'", "form-action 'self'",
        ].join('; ') },
      ],
    }]
  },
}
