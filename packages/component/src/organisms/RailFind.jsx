import { useRef, useState } from 'react'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import ButtonGroup from '../molecules/ButtonGroup.jsx'
import MenuDropdown from '../molecules/MenuDropdown.jsx'
import {LabeledControlSection } from './SettingsPanel.jsx'
import { Menu } from '../molecules/Menu.jsx'
import NavRow from '../molecules/NavRow.jsx'
import TreeRow from '../molecules/TreeRow.jsx'

/* taxonomy-ok: organism, a left rail's find and replace: fields, options Menu, the count row and the hits */
/**
 * RailFind: The editor's find and replace. the editor's find and replace in the left rail, in the place of Pages and Layers, from kol-fxr's
 * `editor/ui/Find.jsx` (kol-ds-ui plan-2026-12-09-fxr-forks-home 3.17). The top row is the field, the options button
 * and the close; the options Menu is Find or Replace, the layer kinds with their counts, Match case and Whole words.
 * Replace adds the "Replace with…" field and Replace and Replace all. Then the count, the scope (This page or All
 * pages) with the previous and next arrows, and the hits, the match in bold accent; on All pages the hits group under
 * their page, a row that opens and closes, the current page's group open at first.
 *
 * It holds no search: the host hands in its options (`query`, `replace`, `replacing`, `kind`, `matchCase`, `whole`,
 * `all`) and takes every change as `onChange(patch)` with the same keys; `kinds` is `[{ value, label, count }]`; `hits`
 * is `[{ key, pageId, icon, label }]` in order, `lit` the index of the lit one, `mark` the RegExp whose first match is
 * drawn bold; `pages` is `[{ id, name }]` and `pageId` the current page. `onKeyDown` goes on both fields.
 *
 * A plain list with nothing to replace and no pages (a rail of names) gives no `kinds`, no `onReplace` and no `pages`:
 * the options button, the scope picker and the other-pages line are not drawn.
 */
function Marked({ text, re }) {
  if (!re) return text
  re.lastIndex = 0
  const m = re.exec(text)
  if (!m) return text
  return <>{text.slice(0, m.index)}<b className="font-semibold text-accent-primary">{m[0]}</b>{text.slice(m.index + m[0].length)}</>
}

const ROW = 'text-[length:var(--kol-kolbox-text)] leading-[var(--kol-kolbox-text-lh)] tracking-[var(--kol-kolbox-text-ls)] font-[var(--kol-kolbox-row-weight,400)]'

export default function RailFind({
  query = '', replace = '', replacing = false, kind = 'all', kinds = [], matchCase = false, whole = false, all = false,
  onChange, onKeyDown, onClose, hits = [], lit = 0, mark, pages = [], pageId, onGo, onPrevious, onNext,
  canReplace = false, canReplaceAll = false, onReplace, onReplaceAll,
}) {
  const optsRef = useRef(null)
  const paged = pages.length > 0
  const options = kinds.length > 0 || !!onReplace
  const [menu, setMenu] = useState(false)
  const [shut, setShut] = useState(() => new Set())
  const menuGroups = [
    [{ label: 'Find', value: 'find', check: !replacing }, { label: 'Replace', value: 'replace', check: replacing }],
    kinds.map((k) => ({ label: k.label, value: `kind:${k.value}`, check: kind === k.value, shortcut: k.count ? String(k.count) : undefined })),
    [{ label: 'Match case', value: 'case', check: matchCase }, { label: 'Whole words', value: 'whole', check: whole }],
  ]
  const pick = (row) => {
    const v = String(row.value)
    if (v === 'find' || v === 'replace') onChange?.({ replacing: v === 'replace' })
    else if (v.startsWith('kind:')) onChange?.({ kind: v.slice(5) })
    else if (v === 'case') onChange?.({ matchCase: !matchCase })
    else if (v === 'whole') onChange?.({ whole: !whole })
  }
  const row = (h) => {
    const i = hits.indexOf(h)
    return <NavRow size="xs" key={`${h.pageId}:${h.key}`} icon={h.icon} label={<Marked text={h.label} re={mark} />} selected={i === lit} onClick={() => onGo?.(i)} data-find-hit />
  }
  const groups = all ? pages.map((p) => ({ p, rows: hits.filter((h) => h.pageId === p.id) })).filter((g) => g.rows.length) : null
  const open = (id) => (id === pageId ? !shut.has(id) : shut.has(id))
  const toggle = (id) => setShut((cur) => { const n = new Set(cur); if (n.has(id)) n.delete(id); else n.add(id); return n })

  return (
    <>
      <LabeledControlSection variant="editor" className={`pt-3! ${replacing ? '' : 'pb-3!'}`}>
        <div className="flex items-center gap-2 pr-2">
          <Input type="search" autoFocus aria-label="Find" placeholder="Find" className="min-w-0 flex-1" value={query} onChange={(e) => onChange?.({ query: e.target.value })} onKeyDown={onKeyDown} />
          {options && <span ref={optsRef} className="ml-1 flex"><Button iconOnly="settings-sliders-vertical" aria-label="Find options" aria-expanded={menu} onClick={() => setMenu((o) => !o)} className="size-4!"/></span>}
          <Button iconOnly="x" aria-label="Close find" onClick={onClose} className="size-4!"/>
        </div>
        {replacing && (
          <>
            <Input size="xs" iconLeft="arrow-right" aria-label="Replace" placeholder="Replace with…"
              value={replace} onChange={(e) => onChange?.({ replace: e.target.value })} onKeyDown={onKeyDown} />
            <ButtonGroup align="right">
              <Button disabled={!canReplace} onClick={onReplace}>Replace</Button>
              <Button disabled={!canReplaceAll} onClick={onReplaceAll}>Replace all</Button>
            </ButtonGroup>
          </>
        )}
        <Menu aria-label="Find options" anchor={optsRef} open={menu} onClose={() => setMenu(false)} onSelect={pick} groups={menuGroups} />
      </LabeledControlSection>
      {!query.trim() && <LabeledControlSection variant="editor" />}
      {query.trim() && (
        <LabeledControlSection variant="editor">
          <div className={`flex items-center gap-1 ${ROW} text-oq-64`} data-find-count>
            <span className="shrink-0">{hits.length} result{hits.length === 1 ? '' : 's'}{paged ? ',' : ''}</span>
            {paged && <MenuDropdown fused={false} variant="primary" size="xs" ariaLabel="Find in" options={['This page', 'All pages']} value={all ? 'All pages' : 'This page'} onChange={(v) => { onChange?.({ all: v === 'All pages' }); setShut(new Set()) }} />}
            <span className="ml-auto flex items-center gap-2">
              <Button iconOnly="chevron-up" aria-label="Previous result" disabled={!hits.length} onClick={onPrevious} className="size-4!"/>
              <Button iconOnly="chevron-down" aria-label="Next result" disabled={!hits.length} onClick={onNext} className="size-4!"/>
            </span>
          </div>
          {groups
            ? groups.map(({ p, rows }) => [
              <TreeRow list key={p.id} tree label={p.name} count={rows.length} expanded={open(p.id)} onClick={() => toggle(p.id)} onToggle={() => toggle(p.id)} data-find-page />,
              ...(open(p.id) ? rows.map(row) : []),
            ])
            : hits.map(row)}
          {paged && !all && <Button variant="text" className="h-auto! self-start border-0! px-1.5! py-0!" onClick={() => onChange?.({ all: true })}>See results on other pages</Button>}
        </LabeledControlSection>
      )}
    </>
  )
}
