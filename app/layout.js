import Link from 'next/link'
import localFont from 'next/font/local'
import { base, description, productionIndex } from '../lib/config'
import { nav, policies } from '../lib/site'
import { MobileNav } from '../components/MobileNav'
import { PrimaryNav } from '../components/PrimaryNav'
import '../styles/globals.css'

const inter = localFont({
  src: './fonts/inter-latin.woff2', variable: '--font-inter', weight: '100 900', display: 'swap',
  adjustFontFallback: 'Arial',
})
const sourceSerif = localFont({
  src: './fonts/source-serif-4-latin.woff2', variable: '--font-source-serif', weight: '200 900', display: 'swap',
  adjustFontFallback: 'Times New Roman',
})

export const metadata = {
  metadataBase: new URL(base),
  title: { template: '%s | Spanforge', default: 'Spanforge | AI Governance, Risk & Compliance' },
  description,
  robots: productionIndex ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: { siteName: 'Spanforge', type: 'website', description },
}

function Brand() {
  return <Link className="brand" href="/" aria-label="Spanforge home">
    <svg aria-hidden="true" viewBox="0 0 36 32" className="brand-mark" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 25h30M6 25v-8L18 7l12 10v8" /><path className="mark-accent" d="M9 21h18m-9-5v9" />
    </svg>Spanforge</Link>
}

function Links({ items }) {
  return items.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)
}

export default function RootLayout({ children }) {
  const organisation = { '@context': 'https://schema.org', '@type': 'Organization', name: 'Spanforge',
    url: base, description, parentOrganization: { '@type': 'Organization', name: 'Sriram Advisory' } }

  return (
    <html lang="en" className={inter.variable + ' ' + sourceSerif.variable}>
      <body>
        <a className="skip" href="#main-content">Skip to content</a>
        <header className="site-header">
          <div className="wrap masthead">
            <div className="brand-group"><Brand /><span>Understand. Govern. Assure.</span></div>
            <div className="header-actions"><Link href="/search">Search</Link><MobileNav items={nav.slice(1)} /></div>
          </div>
          <PrimaryNav items={nav} />
        </header>
        <main id="main-content" tabIndex={-1}>{children}</main>
        <footer className="site-footer">
          <div className="wrap footer-grid">
            <div><Brand /><p className="footer-tagline">Understand. Govern. Assure.</p><p>An initiative of Sriram Advisory.</p></div>
            <nav aria-label="Policies and contact">
              <Links items={[[ '/about', 'About' ], [ '/about#editorial', 'Editorial Standards' ], [ '/contact', 'Contact' ],
                ...policies, [ '/contact#corrections', 'Corrections' ], [ '/saved', 'Saved items' ]]} />
            </nav>
          </div>
        </footer>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation) }} />
      </body>
    </html>
  )
}
