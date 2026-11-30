'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'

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
  return <div>
    <button className="button secondary" type="button" aria-pressed={Boolean(value[id])} onClick={() => update(old => flip(old, id))}>
      {value[id] ? 'Remove bookmark' : 'Save bookmark'}
    </button>
    {error && <p role="status">Bookmarks are unavailable in this browser.</p>}
  </div>
}

export function SavedItems({ items }) {
  const { value, update, error } = useLocal('saved')
  const saved = items.filter(item => value[item.id])
  return <div className="prose">
    <p>Bookmarks are stored in this browser. Clearing this site’s data removes them.</p>
    {error && <p role="status">Bookmarks are unavailable in this browser.</p>}
    {!saved.length && <p>You have no saved items. <a href="/search">Search Spanforge</a> to find something to save.</p>}
    {saved.length > 0 && <><ul className="result-list">{saved.map(item => <li key={item.id}>
      <p className="eyebrow">{item.type}</p><h2><a href={item.href}>{item.title}</a></h2>
      <button type="button" className="text-button" aria-label={'Remove ' + item.title} onClick={() => update(old => flip(old, item.id))}>Remove</button>
    </li>)}</ul><button className="button secondary" type="button" onClick={() => update(() => ({}))}>Clear all bookmarks</button></>}
  </div>
}

export function Progress({ courseId, lessonIds, lessonId }) {
  const { value, update, error } = useLocal('progress')
  const label = lessonId ? 'Lesson completion' : 'Course progress'
  const completed = lessonIds.filter(id => value[id]).length
  return <section className="progress-panel" aria-label={label}>
    <p><strong>{label}</strong> · {completed} of {lessonIds.length} complete</p>
    <progress aria-label={label} value={completed} max={lessonIds.length} />
    <p>Progress is stored in this browser.</p>
    {lessonId ? <button className="button secondary" type="button" aria-pressed={Boolean(value[lessonId])}
      onClick={() => update(old => flip(old, lessonId))}>{value[lessonId] ? 'Mark incomplete' : 'Mark complete'}</button>
      : <button className="text-button" type="button" disabled={!completed} aria-label={'Reset progress for ' + courseId} onClick={() => update(old =>
        Object.fromEntries(Object.entries(old).filter(([id]) => !lessonIds.includes(id))))}>Reset course progress</button>}
    {error && <p role="status">Progress is unavailable in this browser.</p>}
  </section>
}

export function ReadingControls() {
  const [reading, setReading] = useState(false)
  useEffect(() => {
    document.documentElement.classList.toggle('reading-mode', reading)
    return () => document.documentElement.classList.remove('reading-mode')
  }, [reading])
  return <>
    <button className="button secondary" type="button" aria-pressed={reading} onClick={() => setReading(!reading)}>{reading ? 'Exit reading mode' : 'Reading mode'}</button>
    <button className="button secondary" type="button" onClick={() => window.print()}>Print</button>
  </>
}
