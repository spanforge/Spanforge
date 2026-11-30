'use client'

import { useRef } from 'react'
import { usePathname } from 'next/navigation'
import { currentSection } from './PrimaryNav'

export function MobileNav({ items }) {
  const menu = useRef(null)
  const summary = useRef(null)
  const pathname = usePathname()
  return <details ref={menu} className="mobile-nav" onKeyDown={event => {
    if (event.key === 'Escape' && menu.current.open) {
      menu.current.open = false
      summary.current.focus()
    }
  }}>
    <summary ref={summary}>Menu</summary>
    <nav aria-label="Mobile primary">{items.map(([href, label]) => <a key={href} href={href} aria-current={currentSection(pathname, href)}>{label}</a>)}</nav>
  </details>
}
