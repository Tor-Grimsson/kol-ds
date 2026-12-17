import { useState } from 'react'
import { ToolRailSlot } from '@kolkrabbi/kol-shell'

export const title = 'ToolRailSlot'
export const text = 'One tile of the dock, for a bar of your own. `active` is the tool in use, `lit` a toggle that is on, and `join` sets two tiles together.'

export default function ToolRailToolRailSlot() {
  const [grid, setGrid] = useState(true)
  const [page, setPage] = useState(1)
  return (
    <div className="flex items-center gap-2">
      <ToolRailSlot icon="pointer" label="Select" kbd="V" active />
      <ToolRailSlot icon="grid" label="Grid" kbd="G" lit={grid} onClick={() => setGrid((g) => !g)} />
      <span className="flex gap-px">
        <ToolRailSlot filled join="right" icon="chevron-left" iconSize={12} label={`Page ${page - 1}`} disabled={page === 1} onClick={() => setPage((p) => p - 1)} />
        <ToolRailSlot filled join="left" icon="chevron-right" iconSize={12} label={`Page ${page + 1}`} onClick={() => setPage((p) => p + 1)} />
      </span>
    </div>
  )
}
