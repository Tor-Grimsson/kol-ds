import { useState } from 'react'
import { useTick } from './tick.js'
import { Board, Pad, bestOf, keepBest } from './board.jsx'
import { SW, SH, DIRS, SPEEDS, food, newSnake } from './logic/snake.js'

export function SnakeApp({ onQuit }) {
  const [g, setG] = useState(newSnake)
  const [best, setBest] = useState(() => bestOf('snake'))
  const [speed, setSpeed] = useState('2')
  useTick(() => setG((s) => {
    if (s.dead) return s
    const dir = s.next
    const [hx, hy] = s.body[0]
    const head = [hx + dir[0], hy + dir[1]]
    const eat = head[0] === s.food[0] && head[1] === s.food[1]
    const body = [head, ...(eat ? s.body : s.body.slice(0, -1))]
    const hit = head[0] < 0 || head[1] < 0 || head[0] >= SW || head[1] >= SH || body.slice(1).some(([x, y]) => x === head[0] && y === head[1])
    if (hit) { keepBest('snake', s.score); setBest((b) => Math.max(b, s.score)); return { ...s, dead: true } }
    return { ...s, body, dir, food: eat ? food(body) : s.food, score: s.score + (eat ? 1 : 0) }
  }), Math.max(50, SPEEDS[speed][1] - g.score * 2), !g.dead)
  const onKey = (e) => {
    const d = DIRS[e.key]
    if (d) { setG((s) => (s.dir[0] === -d[0] && s.dir[1] === -d[1] ? s : { ...s, next: d })); return }
    if (SPEEDS[e.key]) { setSpeed(e.key); return }
    if (e.key === ' ' && g.dead) { setG(newSnake()); return }
    return false
  }
  const rows = Array.from({ length: SH }, () => Array(SW).fill(' '))
  rows[g.food[1]][g.food[0]] = '*'
  g.body.forEach(([x, y], i) => { if (rows[y]?.[x] !== undefined) rows[y][x] = i ? 'o' : '@' })
  const text = [
    `+${'-'.repeat(SW)}+`,
    ...rows.map((r) => `|${r.join('')}|`),
    `+${'-'.repeat(SW)}+`,
    `score ${g.score}   best ${Math.max(best, g.score)}   ${SPEEDS[speed][0]}${g.dead ? '   dead. space to go again' : ''}`,
  ].join('\n')
  return (
    <div data-app="snake" className="grid gap-2">
      <Board text={text} onKey={onKey} onQuit={onQuit} label="Snake" />
      <Pad onKey={onKey} keys={[['ArrowLeft', '←'], ['ArrowUp', '↑'], ['ArrowDown', '↓'], ['ArrowRight', '→'], [' ', 'again']]} />
      <p className="kol-terminal-dim">arrows or wasd steer   1 slow 2 normal 3 fast   space starts again   q leaves</p>
    </div>
  )
}

export const snake = Object.assign(async (argv, io) => { await io.view(({ quit }) => <SnakeApp onQuit={quit} />); return 0 },
  { help: { line: 'eat the stars, miss the walls. Arrows or wasd.', usage: 'snake' } })
