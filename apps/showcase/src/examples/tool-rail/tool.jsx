import { useState } from 'react'
import { ToolSplit } from '@kolkrabbi/kol-component'

export const title = 'Tools of your own'
export const text = 'A ToolSplit with no menu is one tool. `pressed` is the tool in use, `lit` a switch that is on, and `join` sets two together.'

export default function Example() {
  const [grid, setGrid] = useState(true)
  const [page, setPage] = useState(1)
  return (
    <div className="flex items-center gap-2">
      <ToolSplit icon="pointer-node" label="Select" shortcut="V" pressed />
      <ToolSplit icon="grid" label="Grid" shortcut="G" lit={grid} onClick={() => setGrid((g) => !g)} />
      <span className="flex gap-px">
        <ToolSplit filled join="right" icon="chevron-left" iconSize={12} label={`Page ${page - 1}`} disabled={page === 1} onClick={() => setPage((p) => p - 1)} />
        <ToolSplit filled join="left" icon="chevron-right" iconSize={12} label={`Page ${page + 1}`} onClick={() => setPage((p) => p + 1)} />
      </span>
    </div>
  )
}
