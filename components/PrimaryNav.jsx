'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function currentSection(pathname, href) {
  if (pathname === href) return 'page'
  if (href !== '/' && pathname.startsWith(href + '/')) return 'true'
  return undefined
}

export function PrimaryNav({ items }) {
  const pathname = usePathname()
  return <nav className="wrap desktop-nav" aria-label="Primary">{items.map(([href, label]) => (
    <Link href={href} key={href} aria-current={currentSection(pathname, href)}>{label}</Link>
  ))}</nav>
}
