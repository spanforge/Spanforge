'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { Icon } from './Icons'

export function currentSection(pathname, href) {
  if (pathname === href) return 'page'
  if (href !== '/' && pathname.startsWith(href + '/')) return 'true'
  return undefined
}

export function PrimaryNav({ items }) {
  const pathname = usePathname()
  return <nav className="desktop-nav" aria-label="Primary">{items.map(([href, label]) => (
    <Link href={href} key={href} aria-current={currentSection(pathname, href)}>{label}</Link>
  ))}</nav>
}

/** Search entry points plus the "/" and Ctrl/⌘+K keyboard shortcuts. */
export function HeaderSearch() {
  const pathname = usePathname()
  const router = useRouter()
  useEffect(() => {
    function onKey(event) {
      const target = event.target
      const typing = target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
      const shortcut = (event.key === '/' && !typing) || (event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey))
      if (!shortcut) return
      event.preventDefault()
      const input = document.getElementById('site-search-input')
      if (input) input.focus()
      else router.push('/search')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [router])
  const current = pathname === '/search' ? 'page' : undefined
  return <>
    <Link className="header-search" href="/search" aria-current={current}>
      <Icon name="search" size={16} /><span>Search the library</span><kbd aria-hidden="true">/</kbd>
    </Link>
    <Link className="icon-link header-search-compact" href="/search" aria-label="Search" aria-current={current}><Icon name="search" size={20} /></Link>
  </>
}

export function SavedLink() {
  const pathname = usePathname()
  return <Link className="icon-link saved-link" href="/saved" aria-current={pathname === '/saved' ? 'page' : undefined}>
    <Icon name="bookmark" size={19} /><span className="label">Saved</span><span className="visually-hidden"> items</span>
  </Link>
}
