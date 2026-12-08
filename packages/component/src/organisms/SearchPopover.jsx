import { useRef, useState } from 'react'
import Input from '../atoms/Input.jsx'
import Tag from '../atoms/Tag.jsx'
import IconFrame from '../atoms/IconFrame.jsx'
import OptionRow from '../molecules/OptionRow.jsx'
import { Menu } from '../molecules/Menu.jsx'
import { PopoverLayer } from '../utilities/Popover.jsx'
import { IconLoader } from '@kolkrabbi/kol-icons'

/**
 * SearchPopover — a file-browser search panel over its field (Figma's, as kol-fxr's Home draws it; moved into KOL by
 * plan-2026-12-06-media-kolbox 10.1 from fxr's `HomeRail.jsx` SearchPanel, the data as props).
 *
 *   <SearchPopover anchor={fieldBox} open={open} onClose={close} query={q} onQueryChange={setQ}
 *     filters={[{ id: 'type', label: 'Type:', value, hint: 'Filter by type', groups }]}
 *     searches={['poster']} onSearch={(q) => keep(q)}
 *     files={[{ id, name, tile: { name: 'file', color }, folder, edited: 'Edited 2 days ago', onOpen }]} />
 *
 *   anchor        what the panel lies over (an element, or `{ getBoundingClientRect, contains }`); placement `over`
 *   query         the field's value; `onQueryChange(text)`
 *   filters       a row each, its chip opening the filter's `groups` as a Menu (`label`, `value` beside it, `hint` at the right)
 *   searches      the kept searches, newest first (the clock rows); a press puts it in the field
 *   onSearch(q)   Enter in the field, or a file opened: the host keeps the search
 *   files         the Recent files: `tile` (IconFrame's props, at its 16 step) or `leading` (any node), `folder` and `edited` its second line
 *
 * Its look is the theme's: 380 (`--kol-search-popover-w`), the overlay surface at radius 13 (`.kol-overlay-surface`), the
 * field corners 8 with the 24 glyph (`.kol-search-field`), the Recent label the help role in its ink, lg OptionRows and Tags.
 */
export default function SearchPopover({ anchor, open, onClose, query = '', onQueryChange, filters = [], searches = [], onSearch, files = [], placeholder = 'Search', recentLabel = 'Recent' }) {
  const [menu, setMenu] = useState(null)
  const chips = useRef({})
  const input = useRef(null)
  const run = (q) => { if (q.trim()) onSearch?.(q.trim()) }
  return (
    <PopoverLayer anchor={anchor} open={open} onClose={onClose} placement="over" kind="search">
      <section role="dialog" aria-label={placeholder} data-search-popover
        className="kol-overlay-surface kol-search-popover flex w-[var(--kol-search-popover-w)] max-w-[calc(100vw-var(--kol-spacing-2))] flex-col rounded-[var(--kol-radius-13)] p-2">
        <Input ref={input} size="md" preset="rail" iconLeft="search" placeholder={placeholder} aria-label={placeholder} autoFocus value={query}
          className="kol-search-field" onChange={(e) => onQueryChange?.(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') { run(query); onClose?.() } }} />
        <div className="flex flex-col pt-2">
          {filters.map((f) => (
            <OptionRow key={f.id} as="button" size="lg" data-search-filter={f.id} onClick={() => setMenu(f.id)} hint={f.hint}
              label={<Tag ref={(el) => { chips.current[f.id] = el }} variant="tertiary" hash={false}>{f.label}{f.value && <span className="kol-search-popover-value">{f.value}</span>}</Tag>} />
          ))}
        </div>
        {(searches.length > 0 || files.length > 0) && <div className="kol-search-popover-label kol-ui-help px-3 pt-3 pb-2">{recentLabel}</div>}
        <div className="flex flex-col">
          {searches.map((q) => (
            <OptionRow key={`q:${q}`} as="button" size="lg" leading={<IconLoader name="clock" size={16} />} label={q} onClick={() => { onQueryChange?.(q); onSearch?.(q) }} />
          ))}
          {files.map((f) => (
            <OptionRow key={f.id} as="button" size="lg" data-search-file onClick={() => { run(query); onClose?.(); f.onOpen?.() }} label={f.name}
              leading={f.leading ?? <IconFrame size="3xs" {...f.tile} />}
              description={<span className="inline-flex gap-1.5"><span>{f.folder}</span><span>{f.edited}</span></span>} />
          ))}
        </div>
      </section>
      {filters.map((f) => (
        <Menu key={f.id} aria-label={f.hint} anchor={chips.current[f.id]} open={menu === f.id}
          onClose={() => { setMenu(null); input.current?.focus() }} onSelect={(r) => r.run?.()} groups={f.groups} />
      ))}
    </PopoverLayer>
  )
}
