import { useEffect, useLayoutEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Button, CommandOverlay, TabsRow, mediaSettingsSections, useMediaFeatureSettings } from '@kolkrabbi/kol-component'
import { HubSettingsRail, useStyle } from '@kolkrabbi/kol-shell'
import { highlightRanges } from '@kolkrabbi/kol-search'
import { IconLoader as KolIcon } from '@kolkrabbi/kol-icons'
import { mediaConfig, trailOf } from './features.js'
import { FolioFrame } from './parts.jsx'
import { useFolioSearch } from './search.js'
import { DOCS } from './shelf.js'
import { useSettings, setSettings, DEFAULTS, SORTS, ORDERS, KOL_LIGHTS } from './settings.js'
import { useTheme } from '@kolkrabbi/kol-framework/src/theme.js'

export function useKolboxScope() {
  const [style] = useStyle('kolbox')
  useLayoutEffect(() => {
    const html = document.documentElement
    const was = html.getAttribute('data-theme-variant')
    if (style === 'kolbox') html.setAttribute('data-theme-variant', 'kolbox')
    else html.setAttribute('data-theme-variant', 'classic')
    return () => (was == null ? html.removeAttribute('data-theme-variant') : html.setAttribute('data-theme-variant', was))
  }, [style])
}

export function Frame({ children }) {
  const s = useSettings()
  const { theme } = useTheme()
  const attrs = {
    'data-reader-theme': theme,
    'data-reader-palette': s.palette,
    'data-reader-accent': s.accent,
    ...(s.palette === 'kol' ? { style: {
      '--kol-reader-kol-light': s.kolLight,
      '--kol-reader-kol-dark': s.kolDark,
      ...(KOL_LIGHTS.find(([, hex]) => hex === s.kolLight)?.[2] ? { '--kol-reader-kol-surface': KOL_LIGHTS.find(([, hex]) => hex === s.kolLight)[2] } : {}),
    } } : {}),
  }
  return <FolioFrame className="max-w-none" attrs={attrs}>{children}</FolioFrame>
}

const FLAG = { IS: 'flag-is', EN: 'flag-gb', DE: 'flag-de' }
export function Flags({ langs = [], size = 14 }) {
  if (!langs.length) return <span className="kol-ui-meta text-oq-64">None</span>
  return (
    <span className="inline-flex items-center gap-1">
      {langs.map((l) => FLAG[l]
        ? <span key={l} role="img" aria-label={l} title={l} className="inline-flex"><KolIcon name={FLAG[l]} size={size} /></span>
        : <span key={l} className="kol-ui-meta text-oq-64">{l}</span>)}
    </span>
  )
}

export function LangToggle({ langs = [], lang, onLang, size = 18 }) {
  if (langs.length < 2) return null
  return (
    <span className="inline-flex items-center gap-2" role="group" aria-label="Language">
      {langs.map((l) => (
        <Button size="xs" key={l} variant="ghost" iconOnly={FLAG[l] ?? 'globe'} iconSize={size} onClick={() => onLang(l)} aria-pressed={l === lang} title={l}
          className={`transition-opacity ${l === lang ? '' : 'opacity-40 hover:opacity-80'}`} />
      ))}
    </span>
  )
}

const snippet = (body, terms) => {
  const hay = body.normalize('NFC').toLowerCase()
  const i = Math.min(...terms.map((t) => hay.indexOf(t.normalize('NFC').toLowerCase())).filter((n) => n >= 0))
  if (!Number.isFinite(i)) return body.slice(0, 140)
  const from = Math.max(0, i - 60)
  return `${from ? '…' : ''}${body.normalize('NFC').slice(from, from + 160)}…`
}

const partOf = (d) => (d.book?.chapters.length > 1 ? { label: d.chapter, hint: `in ${d.book.title}` } : { label: d.title, hint: null })

export function SearchOverlay({ open, onClose }) {
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const navigate = useNavigate()
  const find = useFolioSearch()
  const results = useMemo(() => (q.trim() ? find.top(q, 30) : []), [q]) // eslint-disable-line react-hooks/exhaustive-deps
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
  const rows = [
    ...results.map(({ item, type, reasons, highlights }) => ({
      id: `${type.id}/${item.id}`, label: item.title, highlights: highlights.title, hint: type.id === 'chapters' ? `in ${item.book.title}` : item.shelfLabel,
      ...(reasons.some((x) => x.field === 'body') && (() => { const body = snippet(item.body, terms); return { body, bodyHighlights: highlightRanges(body, terms) } })()),
      href: item.href,
    })),
    ...recent.map((d) => ({ id: d.key, ...partOf(d), group: 'Recent', href: d.href })),
    ...(results.length ? find.allRow(q) : []),
  ]
  return (
    <CommandOverlay open={open} onClose={onClose} aria-label="Search the library" placeholder="Search every document: titles, call numbers, the text itself"
      query={q} onQueryChange={(v) => { setQ(v); setActive(0) }} results={rows} suggestions={rows} active={active} onActive={setActive}
      onSelect={(r) => { onClose(); if (r.run) r.run(); else navigate(r.href) }}
      empty={q.trim() && !results.length ? `Nothing in the library matches “${q}”.` : null} />
  )
}

export function useSearchKey(openSearch) {
  useEffect(() => {
    const onKey = (e) => { if (!e.defaultPrevented && (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch() } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [openSearch])
}

const RESET = ['libraryView', 'librarySort', 'libraryDir', 'editorTree', 'editorRail', 'codeMap']
export function SettingsWindow({ open, onOpen, onClose, keys = [] }) {
  const s = useSettings()
  const theme = useTheme()
  const { pathname } = useLocation()
  const config = mediaConfig()
  const media = useMediaFeatureSettings(config?.storageKey, config ?? {})
  const onMedia = !!config && trailOf(pathname)[0]?.id === 'media'
  const set = (key) => (value) => setSettings({ [key]: value })
  const sections = [
    { label: 'Display', rows: [
    ] },
    ...(onMedia ? [{ label: 'Media', rows: mediaSettingsSections({ settings: media.settings, onChange: media.setSettings }).flatMap((sec) => sec.rows) }] : []),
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
    <HubSettingsRail frame="window" open={open} onOpen={onOpen} onClose={onClose} sections={sections}
      shortcuts={keys.length ? [{ section: 'Folio', items: keys }] : []}
      onReset={() => { theme.setTheme('dark'); setSettings(Object.fromEntries(RESET.map((k) => [k, DEFAULTS[k]]))); if (onMedia) media.reset() }}
      display={{ mode: theme.theme, onMode: theme.setTheme, modes: [{ value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }] }} />
  )
}
