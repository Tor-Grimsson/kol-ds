/* folio's chrome: the kolbox scope and paper (Frame), search on kol-search, the settings menu (theme, palette, accent,
   reading size and family) and language flags. The masthead left with plan-2026-12-06-folio-in-kolbox W5; the frame
   every screen sits in is Browser.jsx. */
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, CommandOverlay, LabeledControl, PopoverPanel, QuantityInput, TabsRow } from '@kolkrabbi/kol-component'
import { createIndex, search, highlightRanges } from '@kolkrabbi/kol-search'
import { IconLoader as KolIcon } from '@kolkrabbi/kol-icons'
import { FolioFrame } from './parts'
import { DOCS, bodyOf } from './shelf'
import { useSettings, setSettings, SIZES, KOL_LIGHTS, useSKey } from './settings'

/* Folio wears kolbox's look (plan-2026-11-23 W8.2): kolbox's colors are the theme variant on <html>, where its menus,
   dropdowns and windows (portalled to <body>) find it too; Folio's light or dark is the theme. What was there goes back on
   unmount, so /mockups, which never mounts a Frame, stays as it was. Folio's own inks are re-pointed at kolbox's in
   index.css under the same scope; the layout stays Folio's. */
export function useKolboxScope(theme) {
  useLayoutEffect(() => {
    const html = document.documentElement
    const was = { 'data-theme-variant': html.getAttribute('data-theme-variant'), 'data-theme': html.getAttribute('data-theme') }
    html.setAttribute('data-theme-variant', 'kolbox')
    html.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light')
    return () => Object.entries(was).forEach(([k, v]) => (v == null ? html.removeAttribute(k) : html.setAttribute(k, v)))
  }, [theme])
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
  if (!langs.length) return <span className="kol-ui-meta text-muted">—</span>
  return (
    <span className="inline-flex items-center gap-1">
      {langs.map((l) => FLAG[l]
        ? <span key={l} role="img" aria-label={l} title={l} className="inline-flex"><KolIcon name={FLAG[l]} size={size} /></span>
        : <span key={l} className="kol-ui-meta text-muted">{l}</span>)}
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
        <button key={l} type="button" onClick={() => onLang(l)} aria-pressed={l === lang} title={l}
          className={`inline-flex transition-opacity ${l === lang ? '' : 'opacity-40 hover:opacity-80'}`}>
          <KolIcon name={FLAG[l] ?? 'globe'} size={size} />
        </button>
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
  }))
  return (
    <CommandOverlay variant="kolbox" open={open} onClose={onClose} aria-label="Search the library" placeholder="Search every document — titles, call numbers, the text itself"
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

/* ── settings menu: the KOL Popover window under its button, each row a LabeledControl ── */
export function SettingsMenu({ reading, placement = 'bottom-end' }) {
  const s = useSettings()
  const [open, setOpen] = useState(false)
  const box = useRef(null)
  /* , opens and closes the settings (user, 2026-11-04: "shortcut [,] for settings") */
  useSKey(() => setOpen((o) => !o), ['Comma'])
  return (
    <div ref={box}>
      <Button variant="kolbox" aria-expanded={open} onClick={() => setOpen(!open)} className="whitespace-pre">{'Aa  Settings'}</Button>
      <PopoverPanel anchor={box} open={open} onClose={() => setOpen(false)} placement={placement} title="Settings">
        <div className="flex flex-col gap-4 px-4 pb-4">
          {reading && <>
            <LabeledControl variant="kolbox" label="Text size">
              <QuantityInput variant="kolbox" down="A−" up="A+" downLabel="Smaller text" upLabel="Larger text" value={s.size} min={SIZES[0]} max={SIZES[SIZES.length - 1]} step={SIZES[1] - SIZES[0]} unit="px" onChange={(size) => setSettings({ size })} />
            </LabeledControl>
            <LabeledControl variant="kolbox" label="Typeface"><TabsRow variant="track" choice ariaLabel="Typeface" value={s.family} onChange={(family) => setSettings({ family })} tabs={[{ value: 'auto', label: 'As set' }, { value: 'sans', label: 'Sans' }, { value: 'mono', label: 'Mono' }]} /></LabeledControl>
          </>}
          <LabeledControl variant="kolbox" label="Theme"><TabsRow variant="track" choice ariaLabel="Theme" value={s.theme} onChange={(theme) => setSettings({ theme })} tabs={[{ value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }]} /></LabeledControl>
        </div>
      </PopoverPanel>
    </div>
  )
}
