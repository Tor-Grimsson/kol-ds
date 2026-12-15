import { useState } from 'react'
import Input from '../atoms/Input.jsx'
import DividerLabel from '../molecules/DividerLabel.jsx'
import MediaTile from '../molecules/MediaTile.jsx'
import { PopoverPanel } from '../utilities/Popover.jsx'

/**
 * WindowLineSwell — Effects' Line Swell picker. Effects' Line Swell picker (from kol-fxr's `shell/lineSwell/WindowLineSwell.jsx`,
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
        <Input size="sm" iconLeft="search" aria-label="Search Line Swell" placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} autoFocus />
      </div>
      <div className="flex flex-col gap-3 px-4 pb-4" data-line-swell-picker>
        {shown.map((g) => (
          <section key={g.group} className="flex flex-col gap-2" aria-label={g.group}>
            <DividerLabel>{g.group}</DividerLabel>
            <div className="grid grid-cols-2 gap-2">
              {g.items.map((t) => (
                <MediaTile variant="pick" key={t.id} aspect="3/2" data-tile={t.id} onClick={() => onPick?.(t)}
                  preview={picture?.(t)} name={t.label} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </PopoverPanel>
  )
}
