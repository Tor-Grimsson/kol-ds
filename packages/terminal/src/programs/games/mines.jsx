import { useEffect, useState } from 'react'
import { useTick } from './tick.js'
import { Board, Pad, cellAt, bestOf, keepBest } from './board.jsx'
import { MW, MH, MINES, newMines, count, reveal } from './logic/mines.js'

export function MinesApp({ onQuit }) {
  const [g, setG] = useState(newMines)
  const [, tick] = useState(0)
  const [best, setBest] = useState(() => bestOf('mines'))
  useTick(() => tick((n) => n + 1), 1000, g.state === 'play' && !!g.start)
  useEffect(() => {
    if (g.state !== 'won') return
    keepBest('mines', 10000 - Math.round((g.end - g.start) / 1000))
    setBest(bestOf('mines'))
  }, [g.state, g.end, g.start])
  const toggleFlag = (x, y) => setG((s) => (s.state !== 'play' || s.open[y][x] ? s : { ...s, flag: s.flag.map((r, b) => (b === y ? r.map((f, a) => (a === x ? !f : f)) : r)) }))
  const onKey = (e) => {
    const mv = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1], a: [-1, 0], d: [1, 0], w: [0, -1], s: [0, 1] }[e.key]
    if (mv) { setG((s) => ({ ...s, cx: Math.max(0, Math.min(MW - 1, s.cx + mv[0])), cy: Math.max(0, Math.min(MH - 1, s.cy + mv[1])) })); return }
    if (e.key === ' ' || e.key === 'Enter') { if (g.state !== 'play') setG(newMines()); else setG((s) => reveal(s, s.cx, s.cy)); return }
    if (e.key === 'f') { toggleFlag(g.cx, g.cy); return }
    return false
  }
  const onPointer = {
    onPointerDown: (e) => {
      const [x, y] = cellAt(e, MW, MH, 1, 1, 2)
      if (x < 0 || x >= MW || y < 0 || y >= MH) return
      setG((s) => ({ ...s, cx: x, cy: y }))
      if (e.button === 2 || e.shiftKey) toggleFlag(x, y)
      else setG((s) => reveal(s, x, y))
    },
    onContextMenu: (e) => e.preventDefault(),
  }
  const cell = (x, y) => {
    if (g.open[y][x]) { const n = count(g.mine, x, y); return n ? String(n) : ' ' }
    if (g.state === 'lost' && g.mine?.[y][x]) return '*'
    return g.flag[y][x] ? 'F' : '.'
  }
  const rows = Array.from({ length: MH }, (_, y) => Array.from({ length: MW }, (_, x) => {
    const c = cell(x, y)
    return x === g.cx && y === g.cy ? `[${c}` : ` ${c}`
  }).join(''))
  const flags = g.flag.flat().filter(Boolean).length
  const secs = g.start ? Math.round(((g.end ?? Date.now()) - g.start) / 1000) : 0
  const text = [
    `+${'-'.repeat(MW * 2 + 1)}+`,
    ...rows.map((r) => `|${r} |`),
    `+${'-'.repeat(MW * 2 + 1)}+`,
    `mines ${MINES - flags}   ${secs}s   best ${best ? `${10000 - best}s` : '-'}${g.state === 'won' ? '   cleared. space for another' : g.state === 'lost' ? '   boom. space for another' : ''}`,
  ].join('\n')
  return (
    <div data-app="mines" className="grid gap-2">
      <Board text={text} onKey={onKey} onPointer={onPointer} onQuit={onQuit} label="Mines" />
      <Pad onKey={onKey} keys={[['ArrowLeft', '←'], ['ArrowUp', '↑'], ['ArrowDown', '↓'], ['ArrowRight', '→'], [' ', 'open'], ['f', 'flag']]} />
      <p className="kol-terminal-dim">arrows move   space opens   f flags   click opens, right-click flags   q leaves</p>
    </div>
  )
}

export const mines = Object.assign(async (argv, io) => { await io.view(({ quit }) => <MinesApp onQuit={quit} />); return 0 },
  { help: { line: 'clear the field without opening a mine. Arrows and space, f flags.', usage: 'mines' } })
