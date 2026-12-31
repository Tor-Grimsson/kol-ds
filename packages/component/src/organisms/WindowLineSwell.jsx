import Input from '../atoms/Input.jsx'
import { useState } from 'react'
import DividerLabel from '../molecules/DividerLabel.jsx'
import AssetGrid from '../molecules/AssetGrid.jsx'
import { PopoverPanel } from '../utilities/Popover.jsx'

/**
 * WindowLineSwell: Effects' Line Swell picker. Effects' Line Swell picker (from kol-fxr's `shell/lineSwell/WindowLineSwell.jsx`,
 * plan-2026-12-08-ds-owns-the-ui 3.2): docked beside the rail, its top on `anchor`; title and close, a search that filters
 * by name, a rule per group, the tiles two across with the name under each.
 *
 *   groups          `[{ group, items: [{ id, label, ... }] }]`
 *   picture(tile)   the tile's drawing (the host's board engine at that tile's values)
 *   onPick(tile), onClose
 */
export default function WindowLineSwell({ anchor, groups = [], picture, onPick, onClose }) {
  const [q, setQ] = useState('')
  const shown = groups
    .map((g) => ({ ...g, items: g.items.filter((t) => t.label.toLowerCase().includes(q.trim().toLowerCase())) }))
    .filter((g) => g.items.length)
  return (
    <PopoverPanel anchor={anchor} open onClose={onClose} title="Line Swell" aria-label="Line Swell" className="max-h-120">
      <div className="sticky top-0 z-10 bg-surface-secondary px-4 pb-2">
        <Input type="search" aria-label="Search Line Swell" placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} autoFocus />
      </div>
      <div className="flex flex-col gap-3 px-4 pb-4" data-line-swell-picker>
        {shown.map((g) => (
          <section key={g.group} className="flex flex-col gap-2" aria-label={g.group}>
            <DividerLabel>{g.group}</DividerLabel>
            <AssetGrid cols={2} aspect="3/2" tiles={g.items.map((t) => ({ id: t.id, label: t.label, preview: picture?.(t), 'data-tile': t.id }))}
              onPick={({ id }) => onPick?.(g.items.find((t) => t.id === id))} />
          </section>
        ))}
      </div>
    </PopoverPanel>
  )
}
