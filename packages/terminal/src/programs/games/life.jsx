import { useRef, useState } from 'react'
import { useTick } from './tick.js'
import { Board, Pad, cellAt } from './board.jsx'
import { LW, LH, empty, seed, step, PATTERNS, place } from './logic/life.js'

export function LifeApp({ onQuit }) {
  const [grid, setGrid] = useState(seed)
  const [gen, setGen] = useState(0)
  const [run, setRun] = useState(true)
  const [name, setName] = useState('random')
  const drawing = useRef(null)
  useTick(() => { setGrid(step); setGen((n) => n + 1) }, 110, run)
  const onKey = (e) => {
    if (e.key === ' ') setRun((r) => !r)
    else if (e.key === 'r') { setGrid(seed()); setGen(0); setName('random') }
    else if (e.key === 'c') { setGrid(empty()); setGen(0); setRun(false); setName('empty') }
    else if (e.key === 'n') { setGrid(step); setGen((n) => n + 1) }
    else if (PATTERNS[e.key]) { setGrid(place(PATTERNS[e.key])); setGen(0); setName(PATTERNS[e.key][0]) }
    else return false
  }
  const pending = useRef([])
  const flush = useRef(0)
  const paint = (e) => {
    const [x, y] = cellAt(e, LW, LH, 1, 1)
    if (x < 0 || x >= LW || y < 0 || y >= LH) return
    pending.current.push([x, y])
    if (flush.current) return
    flush.current = requestAnimationFrame(() => {
      flush.current = 0
      const cells = pending.current.splice(0)
      setGrid((g) => {
        if (drawing.current === null) drawing.current = !g[cells[0][1]][cells[0][0]]
        const v = drawing.current
        const next = g.map((row) => row.slice())
        cells.forEach(([cx, cy]) => { next[cy][cx] = v })
        return next
      })
    })
  }
  const onPointer = {
    onPointerDown: (e) => { drawing.current = null; e.currentTarget.setPointerCapture?.(e.pointerId); paint(e) },
    onPointerMove: (e) => { if (e.buttons) paint(e) },
    onPointerUp: () => { requestAnimationFrame(() => { drawing.current = null }) },
  }
  const alive = grid.reduce((a, row) => a + row.filter(Boolean).length, 0)
  const text = [
    `+${'-'.repeat(LW)}+`,
    ...grid.map((row) => `|${row.map((c) => (c ? '#' : ' ')).join('')}|`),
    `+${'-'.repeat(LW)}+`,
    `${name}   gen ${gen}   alive ${alive}   ${run ? 'running' : 'paused'}`,
  ].join('\n')
  return (
    <div data-app="life" className="grid gap-2">
      <Board text={text} onKey={onKey} onPointer={onPointer} onQuit={onQuit} label="Game of Life" />
      <Pad onKey={onKey} keys={[[' ', 'pause'], ['n', 'step'], ['r', 'random'], ['c', 'clear'], ['1', 'glider'], ['2', 'pulsar'], ['3', 'gun']]} />
      <p className="kol-terminal-dim">space pause   n step   r random   c clear   1 glider 2 pulsar 3 gun 4 r-pentomino   drag to draw   q leaves</p>
    </div>
  )
}

export const life = Object.assign(async (argv, io) => { await io.view(({ quit }) => <LifeApp onQuit={quit} />); return 0 },
  { help: { line: 'the Game of Life. Space pauses, r reseeds, click a cell to flip it.', usage: 'life' } })
