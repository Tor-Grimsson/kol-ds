import { createContext, useEffect, useSyncExternalStore } from 'react'

const KEY = 'folio-demo-4'
export const SIZES = [14, 16, 18, 20, 22]
export const ACCENTS = ['green', 'teal', 'blue', 'orange', 'red', 'purple']
export const DEFAULTS = { size: 16, family: 'auto', palette: 'kol', accent: 'teal', canvas: 'match', editorTree: true, editorRail: true, editorPair: null, codeZoom: 100, codeMap: false, libraryView: 'grid', librarySort: 'recent', libraryDir: 'desc', kolLight: '#faf9f5', kolDark: '#19191d', reading: {}, reader: {} }
export const SORTS = [{ value: 'recent', label: 'Most recent' }, { value: 'title', label: 'Title' }, { value: 'call', label: 'Call number' }, { value: 'shelf', label: 'Shelf' }]
export const ORDERS = { date: [['asc', 'Oldest first'], ['desc', 'Newest first']], text: [['asc', 'A-Z'], ['desc', 'Z-A']] }
export const KOL_LIGHTS = [['cream', '#faf9f5', '#f0f0e9'], ['neutral-980', '#fafafa'], ['neutral-973', '#f8f8f8'], ['neutral-949', '#f2f2f2'], ['neutral-933', '#eeeeee']]
export const KOL_DARKS = [['blue-dark', '#222429'], ['neutral-076', '#121215'], ['neutral-106', '#19191d'], ['neutral-137', '#202026'], ['neutral-129', '#212121'], ['neutral-259', '#424242']]

const load = () => {
  try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') } } catch { return { ...DEFAULTS } }
}
let state = load()
const listeners = new Set()

export function setSettings(patch) {
  state = { ...state, ...(typeof patch === 'function' ? patch(state) : patch) }
  try { localStorage.setItem(KEY, JSON.stringify(state)) } catch {   }
  listeners.forEach((l) => l())
}

const subscribe = (l) => { listeners.add(l); return () => listeners.delete(l) }
if (typeof window !== 'undefined') addEventListener('storage', (e) => { if (e.key === KEY) { state = load(); listeners.forEach((l) => l()) } })
export function takeTheme() {
  const { theme, ...rest } = state
  if (theme !== undefined) { state = rest; try { localStorage.setItem(KEY, JSON.stringify(state)) } catch {   } }
  let saved = null
  try { saved = localStorage.getItem('kol-theme') } catch {   }
  if (theme === 'light' || theme === 'dark') return theme
  return saved === 'light' || saved === 'dark' ? null : 'dark'
}

export const useSettings = () => useSyncExternalStore(subscribe, () => state, () => DEFAULTS)
export const CanvasTheme = (globalThis[Symbol.for('@kolkrabbi/kol-folio/CanvasTheme')] ??= createContext(null))

export function saveReading(key, pct) {
  setSettings((s) => ({ reading: { ...s.reading, [key]: { pct: Math.round(pct * 1000) / 10, at: Date.now() } } }))
}

export function ago(t) {
  const m = Math.round((Date.now() - t) / 60000)
  if (m < 1) return 'just now'
  if (m < 60) return `${m} min ago`
  const h = Math.round(m / 60)
  if (h < 24) return `${h} hour${h > 1 ? 's' : ''} ago`
  const d = Math.round(h / 24)
  if (d === 1) return 'yesterday'
  if (d < 7) return `${d} days ago`
  return new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
}

export function useSKey(fn, codes = ['KeyS']) {
  useEffect(() => {
    const onKey = (e) => {
      const char = { KeyS: 's', Comma: ',', Backslash: '\\' }
      const hit = codes.includes(e.code) || codes.some((c) => char[c] === e.key?.toLowerCase())
      if (!hit || e.metaKey || e.ctrlKey) return
      const t = e.target
      if (!e.altKey && t?.closest?.('input, textarea, select, [contenteditable="true"]')) return
      e.preventDefault(); fn()
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

