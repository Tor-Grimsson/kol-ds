import { Fragment, useEffect, useId, useRef, useState } from 'react'
import Input from '../atoms/Input.jsx'
import { KbdKeys } from '../atoms/Kbd.jsx'
import TreeRow from '../molecules/TreeRow.jsx'
import { PopoverLayer } from '../utilities/Popover.jsx'
import { IconLoader } from '@kolkrabbi/kol-icons'
import Tag from '../atoms/Tag.jsx'
import TabsRow from '../molecules/TabsRow.jsx'
import { shortcutInScope } from './ShortcutsOverlay.jsx'
import { createIndex, search } from '@kolkrabbi/kol-search'

function groupRows(rows) {
  const order = []
  const byGroup = new Map()
  rows.forEach((r) => {
    const g = r.group ?? ''
    if (!byGroup.has(g)) { byGroup.set(g, []); order.push(g) }
    byGroup.get(g).push(r)
  })
  return order.flatMap((g) => byGroup.get(g))
}

/**
 * HighlightMatch — default row renderer: underlines the first
 * case-insensitive `query` slice inside `label` at full ink. Exported for
 * consumers building their own rows; not in the package barrel.
 *
 * @param {string} label full row label
 * @param {string} query current query (empty / no match → plain label)
 */
export function HighlightMatch({ label, query, ranges }) {
  if (Array.isArray(ranges)) {
    if (!ranges.length) return <span>{label}</span>
    const out = []
    let at = 0
    ranges.forEach(([s, e], i) => {
      if (s > at) out.push(<span key={`t${i}`}>{label.slice(at, s)}</span>)
      out.push(<span key={`m${i}`} className="text-fg underline decoration-2 underline-offset-[3px]">{label.slice(s, e)}</span>)
      at = e
    })
    if (at < label.length) out.push(<span key="rest">{label.slice(at)}</span>)
    return <>{out}</>
  }
  const idx = query ? label.toLowerCase().indexOf(query.toLowerCase()) : -1
  if (idx === -1) return <span>{label}</span>
  return (
    <>
      <span>{label.slice(0, idx)}</span>
      <span className="text-fg underline decoration-2 underline-offset-[3px]">
        {label.slice(idx, idx + query.length)}
      </span>
      <span>{label.slice(idx + query.length)}</span>
    </>
  )
}

const MODE_LABEL = { search: 'Go to page', add: 'Add' }
const MODE_PLACEHOLDER = { search: 'Search…', add: 'Add…', shortcuts: 'Search shortcuts…' }

function shortcutFolds(shortcuts, path) {
  return shortcuts.filter((s) => shortcutInScope(s, path)).map((s) => ({
    id: `cat:${s.section}`, label: s.section, group: 'Shortcuts', open: true,
    items: (s.items ?? []).map((it, i) => ({ id: it.id ?? `${i}:${it.label}`, label: it.label, hint: it.combo ?? it.keys, ...(typeof it.run === 'function' ? { run: it.run } : {}) })),
  }))
}

/**
 * CommandOverlay — The ⌘K search modal. The ⌘K overlay: search, add, go, shortcuts. Was `ShellSearchOverlay` (still exported, an
 * alias). `mode` names what the overlay is for — `search` (default) · `add` · `shortcuts` (`go` is search's old name). In
 * `shortcuts` it draws `shortcuts` (the AppHub keymap) with NO field, as fold rows: the current page's sections
 * under "Shortcuts", every one open on arrival (its keys in place, label and combo, never run), the footer's
 * Collapse all folding them. AppHub's `S` opens this; its ⌘K opens `search` over files, pages and the same keymap.
 *
 * FOLD ROWS, any mode: a row with `items` is a category — Enter / → / click opens it in place, ← or Enter again
 * closes it; its children are ordinary rows (Enter selects them). An "All" category is just a fold row holding
 * every item. `open: true` on a fold row starts it open; ⌘/Ctrl+Enter (and the footer's second line) opens or
 * closes them all.
 *
 * ARROWS (2026-10-17 — user: *"arrows up down can focus category and arrows left right can enter and back,
 * along with enter key"*): ↑↓ move through rows; → or Enter opens a category (a `keepOpen` row); ← goes back
 * (`onBack`). ← and → only step in and out while the field is empty — typing, they move the caret.
 *
 * Former ShellSearchOverlay — The ⌘K search modal: the dim and a centered panel, the field with its key mark, the tabs
 * when `tabs` is given, grouped rows (the label match-highlighted, the hint at the right), a rule and the key legend.
 * ONE BUILD since 2026-12-08 (`CommandOverlayGrouped`, below): a caller that passes `groups` keeps the lit row itself;
 * any other caller's rows are kept here (`CommandOverlaySelf`) and drawn by the same build. Distinct from Modal
 * (prompt/confirm only) — this is the search/command primitive.
 *
 * Content-agnostic: the consumer filters and passes `results`; selection
 * emits `onSelect(item)` (no navigation here — ported off react-router).
 * The ⌘K binding itself lives in the shell's key handler, not here.
 *
 * Keyboard: ArrowUp/ArrowDown rove the active row (mouse hover roves too),
 * Enter opens it (the top row from the first keystroke), ⌘/Ctrl+Enter opens every hit,
 * Escape closes. Focus trap: focus moves into the input on open, returns to
 * the opener on close, and Tab is pinned — rows are combobox options driven
 * via aria-activedescendant, never tab stops.
 *
 * @param {boolean}  open          mount/unmount the overlay
 * @param {Function} onClose       () => void — backdrop click, Escape, post-select
 * @param {Array}    results       pre-filtered rows: { id, label, group?, hint?, icon?, disabled?, disabledHint? }
 * @param {Array}    [suggestions] rows shown while the query is empty (same shape) —
 *                                 the search modal opens on somewhere to go, not a blank box
 * @param {string}   query         controlled query (drives the highlight slice)
 * @param {Function} onQueryChange (string) => void — input change
 * @param {Function} onSelect      (item) => void — row click / Enter; consumer navigates. A row
 *                                 with `keepOpen` or `action` selects and the modal stays open
 * @param {string}   placeholder   input placeholder
 * @param {string}   [enterLabel]  what Enter does when no row is picked — shown as
 *                                 the panel's last line, so Enter is never a surprise
 *                                 (e.g. `All results for “q”`). Rows may carry
 *                                 `highlights` ([start, end] ranges) from the engine, and a
 *                                 row with a `body` its `bodyHighlights`; both builds draw them.
 * @param {Function} [onOpenResults] (query) => void — ⌘/Ctrl+Enter: every hit, on the consumer's
 *                                 own results surface. Plain Enter keeps its meaning.
 * @param {string}   [resultsLabel] the footer's second line for ⌘Enter (e.g. `All results`)
 * @param {Function} [onBack]      a drill-in's way back (CommandOverlayModes, kol-monitor 2026-10-17): set, the
 *                                 search glyph becomes a back arrow in its slot (the field never moves); Backspace on an empty field calls it —
 *                                 instead of a "← All" row that scrolls away with the list
 * @param {string}   [backLabel]   the arrow's tooltip (default `Back`) — name where it goes ("All modules")
 * @param {string}   [selectLabel] the footer's Enter line while a row is highlighted (default
 *                                 `Go to page`) — a modal whose rows are not pages says what
 *                                 Enter does instead (the rack's module search: `Add module`)
 * @param {Array}    [groups]      the rows as the host keeps them (see `CommandOverlayGrouped`): with `active`, `onActive`,
 *                                 `tab` and `onTab` the host's too. Without it the rows are `results` and `suggestions`
 *                                 and the lit row is kept here.
 * @param {Array}    [tabs]        [{ id, label }]: a row shows under its `tab` and under the first; `tabOnly` only its own
 * @param {string|false} [shortcutHint]  the key mark in the empty field (default `⌘K` in `search`; `false` none)
 */
function CommandOverlaySelf({ shortcutHint, open, onClose, results: raw = [], suggestions = [], expanded = false, onExpand, chips = [], onRemoveChip, children, query = '', onQueryChange, onSelect, placeholder, enterLabel, onOpenResults, resultsLabel = 'All results', selectLabel, onBack, backLabel = 'Back', mode = 'search', shortcuts = [], currentPath, tabs, size, 'aria-label': ariaLabel }) {
  if (mode === 'go') mode = 'search'
  const [active, setActive] = useState(0)
  const [tab, setTab] = useState(null)
  const tabNow = tabs?.some((t) => t.id === tab) ? tab : tabs?.[0]?.id
  const inTab = (r) => !tabs || (tabNow === tabs[0].id ? !r.tabOnly : r.tab === tabNow)
  const base = mode === 'shortcuts' ? shortcutFolds(shortcuts, currentPath) : groupRows((query ? raw : suggestions).filter(inTab))
  const groups = []
  base.forEach((r) => {
    let g = groups.at(-1)
    if (!g || g.title !== (r.group || undefined)) groups.push((g = { title: r.group || undefined, rows: [] }))
    g.rows.push({ ...r, icon: typeof r.icon === 'string' ? r.icon : undefined, ...(Array.isArray(r.items) && mode === 'shortcuts' ? { items: r.items.map((c) => ({ ...c, kbd: true })) } : {}) })
  })
  const rowsKey = base.map((r) => r.id).join('\u0000')
  useEffect(() => { setActive(Math.max(0, base.findIndex((r) => !r.disabled))) }, [query, open, rowsKey, tabNow]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (!open) setTab(null) }, [open])
  const pick = (row) => {
    onSelect?.(row)
    if (!(row?.keepOpen || typeof row?.action === 'function')) onClose?.()
  }
  return (
    <CommandOverlayGrouped
      open={open}
      onClose={onClose}
      mode={mode === 'shortcuts' ? 'shortcuts' : 'search'}
      size={size}
      aria-label={ariaLabel}
      query={query}
      onQueryChange={onQueryChange}
      placeholder={chips.length > 0 ? 'Narrow these results…' : placeholder ?? MODE_PLACEHOLDER[mode] ?? 'Search…'}
      tabs={expanded ? [] : (tabs ?? []).map((t) => ({ value: t.id, label: t.label }))}
      tab={tabNow}
      onTab={setTab}
      groups={groups}
      active={active}
      onActive={setActive}
      onSelect={pick}
      mark={shortcutHint === undefined ? (mode === 'search' ? '⌘K' : null) : shortcutHint || null}
      enterWord={selectLabel ?? MODE_LABEL[mode] ?? 'Go to page'}
      emptyEnterWord={enterLabel}
      onEmptyEnter={onExpand}
      onBack={onBack}
      backLabel={backLabel}
      more={onOpenResults && query ? { label: resultsLabel, run: () => { onOpenResults(query); onClose?.() } } : undefined}
      head={chips.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 px-2 pt-1">
          <span className="kol-helper-10 text-meta shrink-0">FILTERING BY</span>
          {chips.map((t) => <Tag key={t} onRemove={() => onRemoveChip?.(t)}>{t}</Tag>)}
        </div>
      )}
      body={expanded ? children : undefined}
    />
  )
}

function MatchLabel({ label, query, ranges }) {
  if (typeof label !== 'string') return label
  if (Array.isArray(ranges)) {
    if (!ranges.length) return label
    const out = []
    let at = 0
    ranges.forEach(([a, b], i) => {
      if (a > at) out.push(label.slice(at, a))
      out.push(<span key={i} className="underline decoration-2 underline-offset-[3px]">{label.slice(a, b)}</span>)
      at = b
    })
    out.push(label.slice(at))
    return <>{out}</>
  }
  const at = query ? label.toLowerCase().indexOf(query.toLowerCase()) : -1
  if (at < 0) return label
  return <>{label.slice(0, at)}<span className="underline decoration-2 underline-offset-[3px]">{label.slice(at, at + query.length)}</span>{label.slice(at + query.length)}</>
}
const CHORD = /^[⌘⇧⌥⌃]*(?:[^\s\w⌘⇧⌥⌃]|[A-Za-z0-9]|Esc|Enter|Return|Tab|Space|Delete|Backspace|Home|End|PgUp|PgDn|F\d{1,2})$/
const chordsOf = (s) => s.replace(/([⌘⇧⌥⌃])\s+/g, '$1').split(/[\s,]+/).filter(Boolean)
export const isChordRun = (s) => typeof s === 'string' && (isKeyCombo(s) || chordsOf(s).every((t) => CHORD.test(t)))
function KeyHint({ hint }) {
  if (!isChordRun(hint)) return <span className="kol-command-hint kol-command-hint--words max-w-1/2 shrink-0 truncate pl-3">{hint}</span>
  const runs = isKeyCombo(hint) ? [hint] : chordsOf(hint)
  return <span className="flex shrink-0 items-center gap-1.5 pl-3">{runs.map((k, i) => <KbdKeys key={i} keys={k} size="md" />)}</span>
}
function matchKeys(rows, query) {
  const keys = rows.flatMap((f) => (Array.isArray(f.items) ? f.items.map((c) => ({ ...c, id: `${f.id}/${c.id}`, section: f.label })) : [f]))
  const index = createIndex(keys.map((k, i) => ({ id: i, title: String(k.label ?? ''), keywords: [k.section, k.hint].filter(Boolean).map(String), key: k })), { smart: [] })
  return search(index, query).results.map((r) => r.item.key)
}
const FootKey = ({ k, children }) => <span className="flex items-center gap-1"><KbdKeys size="sm" keys={k} />{children}</span>
const FOLD_INDENT = { paddingLeft: 'calc(var(--kol-spacing-3) * 2 + 20px)' }
const FOLD_INDENT_MD = { paddingLeft: 36 }

function CommandOverlayGrouped({ open, onClose, mode = 'search', query = '', onQueryChange, placeholder = 'Search tools, actions, pages…', tabs = [], tab, onTab, groups = [], active = -1, onActive, onSelect, empty, mark = '⌘K', size = 'md', 'aria-label': ariaLabel , enterWord, emptyEnterWord, onEmptyEnter, onBack, backLabel = 'Back', more, head, body }) {
  const keymap = mode === 'shortcuts'
  const field = true
  const [ownQuery, setOwnQuery] = useState('')
  if (keymap && !onQueryChange) query = ownQuery
  const setQuery = keymap && !onQueryChange ? (v) => { setOwnQuery(v); onActive?.(0) } : onQueryChange
  useEffect(() => { if (!open) setOwnQuery('') }, [open])
  const md = size === 'md'
  const input = useRef(null)
  const panel = useRef(null)
  const list = useRef(null)
  const listId = useId()
  const folds = groups.flatMap((g) => g.rows).filter((r) => Array.isArray(r.items))
  const [opened, setOpened] = useState(() => new Set())
  const toggle = (id, on) => setOpened((o) => { const n = new Set(o); (on ?? !n.has(id)) ? n.add(id) : n.delete(id); return n })
  const allOpen = folds.length > 0 && folds.every((r) => opened.has(r.id))
  const toggleAll = () => setOpened(allOpen ? new Set() : new Set(folds.map((r) => r.id)))
  const typedKeys = keymap && query.trim() !== ''
  const shown = typedKeys ? [{ title: groups[0]?.title, rows: matchKeys(groups.flatMap((g) => g.rows), query) }] : groups.map((g) => ({
    ...g,
    rows: g.rows.flatMap((r) => (Array.isArray(r.items)
      ? [{ ...r, icon: opened.has(r.id) ? 'arrow-down' : 'arrow-right', fold: true }, ...(opened.has(r.id) ? r.items.map((c) => ({ ...c, id: `${r.id}/${c.id}`, of: r.id })) : [])]
      : [r])),
  }))
  const rows = shown.flatMap((g) => g.rows)

  useEffect(() => {
    if (!open) return
    const back = document.activeElement
    ;(field ? input.current : panel.current)?.focus({ preventScroll: true })
    setOpened(new Set(folds.filter((r) => r.open).map((r) => r.id)))
    return () => back?.focus?.({ preventScroll: true })
  }, [open]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { list.current?.querySelector(`[data-search-row="${active}"]`)?.scrollIntoView({ block: 'nearest' }) }, [active])
  useEffect(() => { panel.current?.querySelector('.kol-tabs-tab.is-active')?.scrollIntoView({ inline: 'nearest', block: 'nearest' }) }, [tab])

  const step = (dir) => {
    for (let i = active + dir; i >= 0 && i < rows.length; i += dir) if (!rows[i].disabled) return i
    return active
  }
  const at = (id) => rows.findIndex((r) => r.id === id)
  const pick = (r) => {
    if (!r || r.disabled) return
    if (r.fold) return toggle(r.id)
    if (keymap) {
      if (typeof r.run === 'function') { onClose?.(); r.run() } else if (r.of && !typedKeys) { toggle(r.of, false); onActive?.(at(r.of)) }
      return
    }
    onSelect?.(r)
  }
  const key = (e) => {
    if (e.key === 'Escape') return
    if (field || /^(Arrow|Enter$|Tab$)/.test(e.key)) e.stopPropagation()
    const r = rows[active]
    if (!query && onBack && (e.key === 'Backspace' || e.key === 'ArrowLeft')) { e.preventDefault(); onBack(); return }
    if (!query && (e.key === 'ArrowRight' || e.key === 'ArrowLeft') && r && (r.fold || r.of)) {
      e.preventDefault()
      if (e.key === 'ArrowRight' && r.fold) toggle(r.id, true)
      if (e.key === 'ArrowLeft') { toggle(r.fold ? r.id : r.of, false); if (!r.fold) onActive?.(at(r.of)) }
    }
    else if (e.key === 'ArrowRight' && !query && r?.keepOpen) { e.preventDefault(); pick(r) }
    if (e.key === 'ArrowDown') { e.preventDefault(); onActive?.(step(1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); onActive?.(step(-1)) }
    if (e.key === 'Enter') {
      e.preventDefault()
      if ((e.metaKey || e.ctrlKey) && more) more.run()
      else if ((e.metaKey || e.ctrlKey) && folds.length && !query) toggleAll()
      else if (r) pick(r)
      else onEmptyEnter?.()
    }
    if (e.key === 'Tab') {
      e.preventDefault()
      const now = tabs.findIndex((t) => t.value === tab)
      if (field && tabs.length) onTab?.(tabs[(now + (e.shiftKey ? -1 : 1) + tabs.length) % tabs.length].value)
    }
  }
  const enter = rows[active]?.fold ? (opened.has(rows[active].id) ? 'Collapse' : 'Expand')
    : keymap ? (typeof rows[active]?.run === 'function' ? 'Run' : !typedKeys && rows[active]?.of ? 'Collapse' : null)
    : (enterWord ?? 'Run')

  let n = -1
  return (
    <PopoverLayer open={open} onClose={onClose} placement="center" kind="modal">
      <section
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel ?? (keymap ? 'Shortcuts' : 'Search')}
        data-search-panel=""
        data-kolbox-search=""
        tabIndex={field ? undefined : -1}
        onKeyDown={field ? undefined : key}
        className={`kol-command-panel${md ? ' kol-command-panel--md' : ''}${body != null ? ' w-[var(--kol-content-panel)]!' : ''} kol-overlay-surface mt-[20vh] flex max-w-[calc(100vw-var(--kol-spacing-8))] flex-col self-start overflow-hidden outline-none`}
      >
        {field && (
          <div className="flex flex-col gap-2 p-2">
            {head}
            <Input
              ref={input}
              size={md ? 'md' : 'lg'}
              iconLeft={onBack ? undefined : 'search'}
              slotLeft={onBack && (
                <button type="button" aria-label={backLabel} onMouseDown={(e) => e.preventDefault()} onClick={onBack} className="flex shrink-0 cursor-pointer items-center text-oq-64 transition-colors hover:text-oq-96">
                  <IconLoader name="arrow-left" size={16} />
                </button>
              )}
              placeholder={keymap ? (placeholder === 'Search tools, actions, pages…' ? 'Search shortcuts…' : placeholder) : placeholder}
              aria-label="Search"
              role="combobox"
              aria-expanded={rows.length > 0}
              aria-controls={listId}
              aria-activedescendant={active >= 0 && rows[active] ? `${listId}-${active}` : undefined}
              value={query}
              onChange={(e) => setQuery?.(e.target.value)}
              onKeyDown={key}
              slotRight={!query && !keymap && mark && <KbdKeys size="sm" keys={mark} />} />
            {tabs.length > 0 && <TabsRow variant="track" tabs={tabs} value={tab} onChange={(v) => { onTab?.(v); input.current?.focus()   }} className={`${md ? '' : 'h-10! '}w-full overflow-x-auto [scrollbar-width:none] [&>button]:flex-1 [&>button]:shrink-0 [&>button]:px-4`} />}
          </div>
        )}
        {body != null && (
          <>
            <div role="separator" className="kol-command-rule h-px shrink-0" />
            <div className="max-h-[70vh] overflow-y-auto">{body}</div>
          </>
        )}
        {body == null && (rows.length > 0 || field) && (
          <>
            {rows.length === 0 && (
              <div className="flex h-80 flex-col items-center justify-center gap-2 px-8 text-center" data-search-empty="">
                <span className="kol-command-group">{query ? `Nothing found for “${query}”` : 'Nothing to show'}</span>
                {empty && <span className="kol-command-group">{empty}</span>}
              </div>
            )}
            {rows.length > 0 && <div ref={list} id={listId} role="listbox" className={`flex h-80 flex-col ${md ? '' : 'gap-0.5 '}overflow-y-auto px-2 ${field ? '' : 'pt-2'}`}>
              {shown.map((g, gi) => (
                <Fragment key={gi}>
                  {g.title && g.rows.length > 0 && <div className={`kol-command-group shrink-0 ${md ? 'px-2' : 'px-3'} pt-3 pb-2 uppercase`}>{g.title}</div>}
                  {g.rows.map((r) => {
                    const i = ++n
                    const hint = (r.disabled && r.disabledHint) || r.hint
                    return (
                      <TreeRow
                        key={r.id}
                        list
                        size="lg"
                        id={`${listId}-${i}`}
                        role="option"
                        aria-selected={i === active}
                        aria-expanded={r.fold ? opened.has(r.id) : undefined}
                        tabIndex={-1}
                        data-search-row={i}
                        data-fold={r.fold ? '' : undefined}
                        icon={r.of ? undefined : r.icon}
                        label={r.body
                          ? <span className="flex min-w-0 flex-col"><span className="truncate"><MatchLabel label={r.label} query={query} ranges={r.highlights} /></span><span className="kol-command-body truncate"><MatchLabel label={r.body} ranges={r.bodyHighlights ?? []} /></span></span>
                          : <MatchLabel label={r.label} query={query} ranges={r.highlights} />}
                        className={r.body ? `h-auto! ${md ? 'min-h-8' : 'min-h-10'} py-1.5${md ? ' gap-2!' : ''}` : md ? 'h-8! gap-2!' : undefined}
                        active={i === active}
                        disabled={r.disabled}
                        onMouseDown={(e) => e.preventDefault()}
                        onMouseEnter={() => !r.disabled && onActive?.(i)}
                        onClick={() => pick(r)}
                        trailing={hint && (r.kbd && hint === r.hint ? <KeyHint hint={hint} /> : <span className="kol-command-hint max-w-1/2 shrink-0 truncate pl-3">{hint}</span>)}
                        {...(r.of ? { style: md ? FOLD_INDENT_MD : FOLD_INDENT } : md ? { style: { paddingLeft: 4 } } : {})}
                      />
                    )
                  })}
                </Fragment>
              ))}
            </div>}
            <div role="separator" className="kol-command-rule mt-2 h-px shrink-0" />
            <footer className="kol-command-foot flex h-10 shrink-0 items-center gap-4 px-4">
              {rows.length > 1 && <FootKey k="↑↓">Navigate</FootKey>}
              {rows.length > 0 && enter && <FootKey k="↵">{enter}</FootKey>}
              {rows.length === 0 && query && emptyEnterWord && <FootKey k="↵">{emptyEnterWord}</FootKey>}
              <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={onClose} className="outline-none">
                <FootKey k="Esc">Close</FootKey>
              </button>
              {more && (
                <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={more.run} className="ml-auto outline-none" data-more>
                  <FootKey k="⌘↵">{more.label}</FootKey>
                </button>
              )}
              {folds.length > 0 && !query && (
                <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={toggleAll} className="ml-auto outline-none" data-fold-all>
                  <FootKey k="⌘↵">{allOpen ? 'Collapse all' : 'Expand all'}</FootKey>
                </button>
              )}
            </footer>
          </>
        )}
      </section>
    </PopoverLayer>
  )
}

export const isKeyCombo = (s) => typeof s === 'string' && /^[⌘⇧⌥⌃]*[^\s⌘⇧⌥⌃]+$/.test(s)
function CommandOverlayFromResults({ results, mode, ...props }) {
  const groups = []
  results.forEach((r, i) => {
    const title = mode === 'commands' ? undefined : r.group
    let g = groups.find((x) => x.title === title)
    if (!g) groups.push((g = { title, rows: [] }))
    g.rows.push({ ...r, id: r.id ?? `${i}:${typeof r.label === 'string' ? r.label : ''}`, hint: r.hint || undefined, kbd: isKeyCombo(r.hint) })
  })
  return <CommandOverlayGrouped {...props} mode="search" groups={groups} mark={mode === 'commands' ? null : undefined} />
}

export default function CommandOverlay(props) {
  if (props.groups == null && props.mode !== 'commands' && props.active === undefined) return <CommandOverlaySelf {...props} />
  return props.results ? <CommandOverlayFromResults {...props} /> : <CommandOverlayGrouped {...props} />
}
