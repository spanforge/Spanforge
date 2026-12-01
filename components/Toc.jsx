'use client'

import { useEffect, useState } from 'react'

/** "On this page" list that highlights the section currently being read. */
export function Toc({ headings, label = 'On this page' }) {
  const [active, setActive] = useState(headings[0]?.[0])
  useEffect(() => {
    const targets = headings.map(([id]) => document.getElementById(id)).filter(Boolean)
    if (!targets.length) return undefined
    function update() {
      const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 80
      let current = targets[0].id
      for (const target of targets) {
        if (target.getBoundingClientRect().top - offset - 8 <= 0) current = target.id
        else break
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = targets[targets.length - 1].id
      setActive(current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [headings])

  return <nav aria-label={label} className="toc"><ul>{headings.map(([id, title]) => <li key={id}>
    <a href={'#' + id} className={active === id ? 'active' : undefined} aria-current={active === id ? 'location' : undefined}>{title}</a>
  </li>)}</ul></nav>
}
