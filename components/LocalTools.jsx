'use client'

import Link from 'next/link'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { Icon } from './Icons'

const prefix = 'spanforge:v2:'
const event = 'spanforge:storage'
const unavailable = '{"unavailable":true}'

function read(key) {
  try { return window.localStorage.getItem(prefix + key) || '{}' } catch { return unavailable }
}

function subscribe(callback) {
  window.addEventListener('storage', callback)
  window.addEventListener(event, callback)
  return () => {
    window.removeEventListener('storage', callback)
    window.removeEventListener(event, callback)
  }
}

function useLocal(key) {
  const raw = useSyncExternalStore(subscribe, () => read(key), () => '{}')
  let value = {}
  try {
    const parsed = JSON.parse(raw)
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) value = parsed
  } catch {}
  const [error, setError] = useState(false)

  function update(transform) {
    try {
      const old = JSON.parse(read(key))
      const previous = old && typeof old === 'object' && !Array.isArray(old) ? old : {}
      if (previous.unavailable) throw new Error('Storage unavailable')
      window.localStorage.setItem(prefix + key, JSON.stringify(transform(previous)))
      window.dispatchEvent(new Event(event))
      setError(false)
    } catch {
      setError(true)
    }
  }
  return { value, update, error: error || value.unavailable }
}

function flip(previous, id) {
  const next = { ...previous }
  if (next[id]) delete next[id]
  else next[id] = true
  return next
}

export function Bookmark({ id }) {
  const { value, update, error } = useLocal('saved')
  const saved = Boolean(value[id])
  return <div>
    <button className="button ghost small" type="button" aria-pressed={saved} onClick={() => update(old => flip(old, id))}>
      <Icon name={saved ? 'bookmarkFilled' : 'bookmark'} size={16} />{saved ? 'Remove bookmark' : 'Save bookmark'}
    </button>
    {error && <p role="status">Bookmarks are unavailable in this browser.</p>}
  </div>
}

export function SavedItems({ items }) {
  const { value, update, error } = useLocal('saved')
  const saved = items.filter(item => value[item.id])
  return <div className="discovery">
    {error && <p role="status" className="preview-banner">Bookmarks are unavailable in this browser.</p>}
    {!saved.length && <section className="empty-state" aria-label="No saved items">
      <span className="role-icon"><Icon name="bookmark" size={20} /></span>
      <h2>You haven’t saved anything yet</h2>
      <p>Use <strong>Save bookmark</strong> at the top of any guide, lesson or template to keep it here. Bookmarks stay in this browser only.</p>
      <div className="actions"><Link className="button secondary" href="/search">Search the library</Link><Link className="button secondary" href="/learn">Browse learning paths</Link></div>
    </section>}
    {saved.length > 0 && <>
      <div className="search-status"><h2>{saved.length} saved {saved.length === 1 ? 'item' : 'items'}</h2>
        <button className="text-button" type="button" onClick={() => update(() => ({}))}>Clear all bookmarks</button></div>
      <ul className="result-list">{saved.map(item => <li key={item.id}><div className="result-row">
        <div><span className="badge neutral">{item.type}</span><h3><Link href={item.href}>{item.title}</Link></h3>{item.summary && <p>{item.summary}</p>}</div>
        <button type="button" className="button ghost small" aria-label={'Remove ' + item.title} onClick={() => update(old => flip(old, item.id))}><Icon name="close" size={16} />Remove</button>
      </div></li>)}</ul>
      <p className="article-meta">Bookmarks are stored in this browser. Clearing this site’s data removes them.</p>
    </>}
  </div>
}

function Bar({ completed, total, label }) {
  const percent = total ? Math.round(completed / total * 100) : 0
  return <div className="progress-bar" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={total} aria-valuenow={completed}
    aria-valuetext={completed + ' of ' + total + ' lessons complete'}><span style={{ width: percent + '%' }} /></div>
}

export function Progress({ courseId, courseTitle, lessonIds, lessonId }) {
  const { value, update, error } = useLocal('progress')
  const label = lessonId ? 'Lesson completion' : 'Course progress'
  const completed = lessonIds.filter(id => value[id]).length
  const done = Boolean(lessonId && value[lessonId])
  return <section className="progress-panel" aria-label={label}>
    <div className="progress-head">
      <p><strong>{label}</strong> · {completed} of {lessonIds.length} complete</p>
      {lessonId ? <button className={done ? 'button secondary small' : 'button small'} type="button" aria-pressed={done}
        onClick={() => update(old => flip(old, lessonId))}><Icon name="check" size={16} />{done ? 'Mark incomplete' : 'Mark complete'}</button>
        : <button className="text-button" type="button" disabled={!completed} aria-label={'Reset progress for ' + (courseTitle || courseId)} onClick={() => update(old =>
          Object.fromEntries(Object.entries(old).filter(([id]) => !lessonIds.includes(id))))}>Reset progress</button>}
    </div>
    <Bar completed={completed} total={lessonIds.length} label={label} />
    <p className="note">Progress is stored in this browser only.</p>
    {error && <p role="status">Progress is unavailable in this browser.</p>}
  </section>
}

/** Numbered lesson list with completion state and a "continue" call to action. */
export function Curriculum({ lessons, courseHref }) {
  const { value } = useLocal('progress')
  const next = lessons.find(lesson => !value[lesson.id])
  const started = lessons.some(lesson => value[lesson.id])
  return <>
    <ol className="curriculum">{lessons.map((lesson, index) => {
      const done = Boolean(value[lesson.id])
      return <li key={lesson.id} className={done ? 'done' : undefined}><Link href={lesson.href}>
        <span className="num" aria-hidden="true">{done ? <Icon name="check" size={15} /> : index + 1}</span>
        <span className="title">{lesson.title}</span>
        <span className="state">{done ? 'Completed' : 'Lesson ' + (index + 1)}</span>
      </Link></li>
    })}</ol>
    {lessons.length > 0 && <div className="actions">
      {next ? <Link className="button" href={next.href}>{started ? 'Continue: ' + next.title : 'Start the course'}<Icon name="arrow" size={16} /></Link>
        : <Link className="button secondary" href={courseHref + '#completion'}>All lessons complete. Review the completion guidance</Link>}
    </div>}
  </>
}

export function ReadingControls() {
  const [reading, setReading] = useState(false)
  useEffect(() => {
    document.documentElement.classList.toggle('reading-mode', reading)
    return () => document.documentElement.classList.remove('reading-mode')
  }, [reading])
  return <>
    <button className="button ghost small" type="button" aria-pressed={reading} onClick={() => setReading(!reading)}>
      <Icon name="reading" size={16} />{reading ? 'Exit reading mode' : 'Reading mode'}
    </button>
    <button className="button ghost small" type="button" onClick={() => window.print()}><Icon name="print" size={16} />Print</button>
  </>
}

export function CopyEmail({ email }) {
  const [copied, setCopied] = useState(false)
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch { setCopied(false) }
  }
  return <div className="copy-row">
    <span className="email">{email}</span>
    <button type="button" className="button secondary small" onClick={copy}><Icon name={copied ? 'check' : 'copy'} size={16} />{copied ? 'Copied' : 'Copy address'}</button>
    <a className="button small" href={'mailto:' + email}><Icon name="mail" size={16} />Open email app</a>
    <span className="visually-hidden" role="status">{copied ? 'Email address copied' : ''}</span>
  </div>
}
