import Link from 'next/link'
import localFont from 'next/font/local'
import { base, description, productionIndex } from '../lib/config'
import { nav, policies } from '../lib/site'
import { MobileNav } from '../components/MobileNav'
import { HeaderSearch, PrimaryNav, SavedLink } from '../components/PrimaryNav'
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
  applicationName: 'Spanforge',
  robots: productionIndex ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: { siteName: 'Spanforge', type: 'website', description, locale: 'en_GB' },
  twitter: { card: 'summary_large_image' },
}

export const viewport = { themeColor: '#101e30' }

const tagline = 'Understand. Govern. Assure.'
const sectionLinks = nav.slice(1)
const footerColumns = [
  ['Explore', sectionLinks.filter(([href]) => href !== '/about')],
  ['Spanforge', [['/about', 'About'], ['/about#editorial', 'Editorial standards'], ['/contact', 'Contact'], ['/contact#corrections', 'Request a correction'], ['/saved', 'Saved items']]],
  ['Legal', policies],
]

function Brand({ tag = false }) {
  return <Link className="brand" href="/" aria-label="Spanforge home">
    <svg aria-hidden="true" viewBox="0 0 36 32" className="brand-mark" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 25h30M6 25v-8L18 7l12 10v8" /><path className="mark-accent" d="M9 21h18m-9-5v9" />
    </svg>
    <span className="brand-text"><span className="brand-name">Spanforge</span>{tag && <span className="brand-tagline">{tagline}</span>}</span>
  </Link>
}

export default function RootLayout({ children }) {
  const organisation = { '@context': 'https://schema.org', '@type': 'Organization', name: 'Spanforge',
    url: base, description, slogan: tagline, parentOrganization: { '@type': 'Organization', name: 'Sriram Advisory' } }

  return (
    <html lang="en" className={inter.variable + ' ' + sourceSerif.variable}>
      <body>
        <a className="skip" href="#main-content">Skip to content</a>
        <header className="site-header">
          <div className="wrap masthead">
            <Brand tag />
            <PrimaryNav items={sectionLinks} />
            <div className="header-actions">
              <HeaderSearch />
              <SavedLink />
              <MobileNav items={nav} secondary={[['/search', 'Search'], ['/saved', 'Saved items'], ['/contact', 'Contact']]} />
            </div>
          </div>
        </header>
        <main id="main-content" tabIndex={-1}>{children}</main>
        <footer className="site-footer">
          <div className="wrap footer-grid">
            <div className="footer-brand">
              <Brand />
              <p className="footer-tagline">{tagline}</p>
              <p>{description}</p>
            </div>
            {footerColumns.map(([title, links]) => <nav key={title} className="footer-col" aria-label={title}>
              <h2>{title}</h2>
              <ul>{links.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
            </nav>)}
          </div>
          <div className="wrap footer-bottom">
            <span>© {new Date().getFullYear()} Spanforge. An initiative of Sriram Advisory.</span>
            <span>Educational material, not legal advice. <Link href="/disclaimer">Read the disclaimer</Link>.</span>
          </div>
        </footer>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation) }} />
      </body>
    </html>
  )
}
