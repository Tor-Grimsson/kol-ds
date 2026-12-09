/* folio's chrome: the kolbox scope and paper (Frame), search on kol-search, the settings menu (theme, palette, accent,
   reading size and family) and language flags. The masthead left with plan-2026-12-06-folio-in-kolbox W5; the frame
   every screen sits in is Browser.jsx. */
import { useEffect, useLayoutEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, CommandOverlay, TabsRow } from '@kolkrabbi/kol-component'
import { HubSettingsRail, useStyle } from '@kolkrabbi/kol-shell'
import { createIndex, search, highlightRanges } from '@kolkrabbi/kol-search'
import { IconLoader as KolIcon } from '@kolkrabbi/kol-icons'
import { FolioFrame } from './parts.jsx'
import { DOCS, bodyOf } from './shelf.js'
import { useSettings, setSettings, DEFAULTS, SORTS, ORDERS, KOL_LIGHTS } from './settings.js'

/* Folio wears kolbox's look (plan-2026-11-23 W8.2): kolbox's colors are the theme variant on <html>, where its menus,
   dropdowns and windows (portalled to <body>) find it too; Folio's light or dark is the theme. What was there goes back on
   unmount, so /mockups, which never mounts a Frame, stays as it was. Folio's own inks are re-pointed at kolbox's in
   index.css under the same scope; the layout stays Folio's. */
export function useKolboxScope(theme) {
  /* the skin is the settings window's Style (ds-owns-the-ui 2.3); folio's own default is Kolbox */
  const [style] = useStyle('kolbox')
  useLayoutEffect(() => {
    const html = document.documentElement
    const was = { 'data-theme-variant': html.getAttribute('data-theme-variant'), 'data-theme': html.getAttribute('data-theme') }
    if (style === 'kolbox') html.setAttribute('data-theme-variant', 'kolbox')
    else html.removeAttribute('data-theme-variant')
    html.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light')
    return () => Object.entries(was).forEach(([k, v]) => (v == null ? html.removeAttribute(k) : html.setAttribute(k, v)))
  }, [theme, style])
}

/* the frame, carrying the viewer's theme, palette and accent; full width (W1.1) */
export function Frame({ children }) {
  const s = useSettings()
  useKolboxScope(s.theme)
  const attrs = {
    'data-reader-theme': s.theme,
    'data-reader-palette': s.palette,
    'data-reader-accent': s.accent,
    /* the KOL palette's two picks */
    ...(s.palette === 'kol' ? { style: {
      '--kol-reader-kol-light': s.kolLight,
      '--kol-reader-kol-dark': s.kolDark,
      ...(KOL_LIGHTS.find(([, hex]) => hex === s.kolLight)?.[2] ? { '--kol-reader-kol-surface': KOL_LIGHTS.find(([, hex]) => hex === s.kolLight)[2] } : {}),
    } } : {}),
  }
  return <FolioFrame className="max-w-none" attrs={attrs}>{children}</FolioFrame>
}

/* ── language flags (kol-icons' external flags, round, drawn bare: the square 2px ring was for the old rectangular flags) ── */
const FLAG = { IS: 'flag-is', EN: 'flag-gb', DE: 'flag-de' }
export function Flags({ langs = [], size = 14 }) {
  if (!langs.length) return <span className="kol-ui-meta text-oq-64">—</span>
  return (
    <span className="inline-flex items-center gap-1">
      {langs.map((l) => FLAG[l]
        ? <span key={l} role="img" aria-label={l} title={l} className="inline-flex"><KolIcon name={FLAG[l]} size={size} /></span>
        : <span key={l} className="kol-ui-meta text-oq-64">{l}</span>)}
    </span>
  )
}

/* ── the language toggle (plan library-connections W4): a text read in Icelandic and English shows both flags on its title
   row; the lit one is the language on the page, a click on the other swaps the text in place ── */
export function LangToggle({ langs = [], lang, onLang, size = 18 }) {
  if (langs.length < 2) return null
  return (
    <span className="inline-flex items-center gap-2" role="group" aria-label="Language">
      {langs.map((l) => (
        <Button size="sm" key={l} tone="ghost" iconOnly={FLAG[l] ?? 'globe'} iconSize={size} onClick={() => onLang(l)} aria-pressed={l === lang} title={l}
          className={`transition-opacity ${l === lang ? '' : 'opacity-40 hover:opacity-80'}`} />
      ))}
    </span>
  )
}

/* ── search (W8): kol-search over every document's title, call number, kind, origin, shelf and its text ── */
const plain = (md) => md.replace(/[#>*_`|[\]()-]+/g, ' ').replace(/\s+/g, ' ').trim()
let INDEX = null
const indexOf = () => (INDEX ??= createIndex(DOCS.filter((d) => !d.hidden).map((d) => ({
  id: d.key,
  title: d.title,
  kind: d.shelfLabel,
  tags: [d.code, d.origin, ...d.langs, ...(d.tags ?? [])].filter(Boolean),
  keywords: [d.call, d.book?.title, d.chapter].filter(Boolean),
  headings: [...(d.source ?? '').matchAll(/^#{2,3}\s+(.+)$/gm)].map((m) => m[1]),
  description: d.book?.title ?? '',
  body: plain(bodyOf(d)),
  date: d.date,
  href: d.href,
  doc: d,
}))))
export const searchDocs = (q) => (q.trim() ? search(indexOf(), q).results : [])

/* a window of the body around the first hit */
const snippet = (body, terms) => {
  /* NFC keeps the string's length, so an index here is an index into the body */
  const hay = body.normalize('NFC').toLowerCase()
  const i = Math.min(...terms.map((t) => hay.indexOf(t.normalize('NFC').toLowerCase())).filter((n) => n >= 0))
  if (!Number.isFinite(i)) return body.slice(0, 140)
  const from = Math.max(0, i - 60)
  return `${from ? '…' : ''}${body.normalize('NFC').slice(from, from + 160)}…`
}

/* the search modal (W8): CommandOverlay folio, this host keeps the query, the lit row and the rows */
export function SearchOverlay({ open, onClose }) {
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const navigate = useNavigate()
  const results = useMemo(() => searchDocs(q).slice(0, 30), [q])
  /* with nothing typed: the documents last opened here, then the newest, eight at most (his "open on its recent documents", 2026-12-08) */
  const { reading } = useSettings()
  const recent = useMemo(() => {
    if (q.trim()) return []
    const shown = DOCS.filter((d) => !d.hidden)
    const byKey = new Map(shown.map((d) => [d.key, d]))
    const opened = Object.entries(reading ?? {}).sort((a, b) => b[1].at - a[1].at).map(([key]) => byKey.get(key)).filter(Boolean)
    const newest = [...shown].sort((a, b) => String(b.date ?? '').localeCompare(String(a.date ?? '')))
    return [...new Set([...opened, ...newest])].slice(0, 8)
  }, [q, reading])
  const terms = q.trim().split(/\s+/).filter((t) => t && !t.includes(':') && !t.startsWith('-'))

  useEffect(() => { if (open) setActive(0) }, [open])
  const rows = results.map((r) => ({
    id: r.item.id,
    label: r.item.doc.book?.chapters.length > 1 ? r.item.doc.chapter : r.item.title,
    highlights: highlightRanges(r.item.doc.book?.chapters.length > 1 ? r.item.doc.chapter : r.item.title, terms),
    group: r.item.kind,
    hint: r.item.doc.book?.chapters.length > 1 ? `in ${r.item.doc.book.title}` : null,
    ...(r.reasons.some((x) => x.field === 'body') && (() => { const body = snippet(r.item.body, terms); return { body, bodyHighlights: highlightRanges(body, terms) } })()),
    href: r.item.href,
  })).concat(recent.map((d) => ({ id: d.key, label: d.book?.chapters.length > 1 ? d.chapter : d.title, group: 'Recent', hint: d.book?.chapters.length > 1 ? `in ${d.book.title}` : null, href: d.href })))
  return (
    <CommandOverlay open={open} onClose={onClose} aria-label="Search the library" placeholder="Search every document — titles, call numbers, the text itself"
      query={q} onQueryChange={(v) => { setQ(v); setActive(0) }} results={rows} active={active} onActive={setActive}
      onSelect={(r) => { onClose(); navigate(r.href) }}
      empty={q.trim() && !results.length ? `Nothing in the library matches “${q}”.` : null} />
  )
}

/* ⌘K / ctrl+K anywhere on /demo-4 */
export function useSearchKey(setOpen) {
  useEffect(() => {
    const onKey = (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen(true) } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setOpen])
}

/* ── settings: kol-shell's settings window (plan-2026-12-08-ds-owns-the-ui 2.3), the button and , open it; the reading rows
   go in its Display section under Mode (folio's own light or dark) and Style (Default or Kolbox) ── */
/* THE WINDOW CARRIES EVERY SETTING (plan-2026-12-09-folio-cards 2.1): the reading rows (Typeface left, his ruling
   2026-12-09: "remove it"; a book reads as set) on every screen, the library's
   and the editor's beside them, each on the same key the toolbar or the editor's menus write. The paper rows (palette,
   accent, the two papers) wait for his review of the reader. `keys` is the app's shortcut list, the Shortcuts tab. */
const RESET = ['theme', 'libraryView', 'librarySort', 'libraryDir', 'editorTree', 'editorRail', 'codeMap']
export function SettingsMenu({ keys = [] }) {
  const s = useSettings()
  const [open, setOpen] = useState(false)
  /* ⌘, opens and closes the settings: the window's own key (`onOpen`; it was a bare `,` here until 2026-12-09) */
  const set = (key) => (value) => setSettings({ [key]: value })
  const sections = [
    { label: 'Display', rows: [
    ] },
    { label: 'Library', rows: [
      { label: 'View', type: 'choice', value: s.libraryView, onChange: set('libraryView'), options: [{ value: 'grid', label: 'Grid' }, { value: 'list', label: 'List' }] },
      { label: 'Sort by', type: 'choice', value: s.librarySort, onChange: set('librarySort'), options: SORTS },
      { label: 'Order', type: 'choice', value: s.libraryDir, onChange: set('libraryDir'), options: ORDERS[s.librarySort === 'recent' ? 'date' : 'text'].map(([value, label]) => ({ value, label })) },
    ] },
    { label: 'Editor', rows: [
      { label: 'File tree', type: 'switch', on: s.editorTree, onChange: set('editorTree') },
      { label: 'Rail', type: 'switch', on: s.editorRail, onChange: set('editorRail') },
      { label: 'Minimap', type: 'switch', on: s.codeMap, onChange: set('codeMap') },
    ] },
  ]
  return (
    <>
      {/* the glyph is the Button's icon (was "Aa" typed into the label, plan-2026-12-09-folio-review-2 7.2) */}
      <Button size="sm" iconLeft="settings-sliders" aria-expanded={open} onClick={() => setOpen(!open)}>Settings</Button>
      <HubSettingsRail frame="window" open={open} onOpen={() => setOpen(true)} onClose={() => setOpen(false)} sections={sections}
        shortcuts={keys.length ? [{ section: 'Folio', items: keys }] : []}
        onReset={() => setSettings(Object.fromEntries(RESET.map((k) => [k, DEFAULTS[k]])))}
        display={{ mode: s.theme, onMode: (theme) => setSettings({ theme }), modes: [{ value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }] }} />
    </>
  )
}
