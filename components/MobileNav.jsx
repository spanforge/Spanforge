'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { currentSection } from './PrimaryNav'
import { Icon } from './Icons'

export function MobileNav({ items, secondary = [] }) {
  const [open, setOpen] = useState(false)
  const button = useRef(null)
  const panel = useRef(null)
  const pathname = usePathname()

  // Close whenever the route changes.
  useEffect(() => { setOpen(false) }, [pathname])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    if (!open) return undefined
    panel.current?.querySelector('a')?.focus()
    function onKey(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        button.current?.focus()
      }
      if (event.key === 'Tab' && panel.current) {
        const focusable = [button.current, ...panel.current.querySelectorAll('a')]
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('menu-open')
    }
  }, [open])

  return <div className="mobile-nav">
    <button ref={button} type="button" className="menu-button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
      <Icon name={open ? 'close' : 'menu'} size={18} />{open ? 'Close' : 'Menu'}
    </button>
    <div id="mobile-menu" ref={panel} className="menu-panel" hidden={!open}>
      <nav aria-label="Mobile primary">{items.map(([href, label]) => (
        <Link key={href} href={href} aria-current={currentSection(pathname, href)} onClick={() => setOpen(false)}>
          {label}<Icon name="arrow" size={18} />
        </Link>
      ))}</nav>
      {secondary.length > 0 && <div className="menu-secondary">{secondary.map(([href, label]) => (
        <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>
      ))}</div>}
    </div>
  </div>
}
