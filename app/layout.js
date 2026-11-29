import Link from 'next/link'
import Image from 'next/image'
import { base, description, nav, policies } from '../lib/site'
import '../styles/globals.css'

export const metadata = {
  metadataBase: new URL(base),
  title: { template: '%s | Spanforge', default: 'Spanforge | AI Governance Learning, Research & Advisory' },
  description,
  openGraph: { siteName: 'Spanforge', type: 'website', description },
}

function Brand() {
  return <Link className="brand" href="/"><Image src="/logo.png" width={36} height={36} alt="" />Spanforge</Link>
}

function Links({ items }) {
  return items.map(([href, text]) => <Link key={href} href={href}>{text}</Link>)
}

export default function RootLayout({ children }) {
  const organisation = { '@context': 'https://schema.org', '@type': 'Organization', name: 'Spanforge',
    url: base, logo: base + '/logo.png', description, parentOrganization: { '@type': 'Organization', name: 'Sriram Advisory' } }

  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main-content">Skip to content</a>
        <header className="site-header">
          <div className="wrap header-inner">
            <Brand />
            <nav className="desktop-nav" aria-label="Primary"><Links items={nav} /></nav>
            <details className="mobile-nav"><summary>Menu</summary><nav aria-label="Mobile primary">{nav.map(([href, text]) => <a key={href} href={href}>{text}</a>)}</nav></details>
          </div>
        </header>
        <main id="main-content" tabIndex={-1}>{children}</main>
        <footer className="site-footer">
          <div className="wrap footer-grid">
            <div><Brand /><p>An initiative of Sriram Advisory.</p></div>
            <nav aria-label="Footer navigation"><Links items={nav} /></nav>
            <nav aria-label="Policies and contact"><Links items={[[ '/contact', 'Contact' ], [ '/about#editorial', 'Editorial policy' ], [ '/contact#corrections', 'Corrections' ], ...policies]} /></nav>
          </div>
        </footer>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation) }} />
      </body>
    </html>
  )
}
