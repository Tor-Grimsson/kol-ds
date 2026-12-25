import { useEffect, useRef, useState } from 'react'
import { parseAnsi, cropRuns, plainOf } from './ansi.js'
import { splitFrames } from './frames.js'
import { ART_FILES } from './samples.js'
import { prefersReducedMotion } from './ascii.js'

const FPS = 30
const ROWS = 20
const colsOf = (io) => io.env?.cols ?? 80
const MODIFIERS = new Set(['Shift', 'Control', 'Alt', 'Meta', 'CapsLock'])

function useQuitKeys(quit, any = false) {
  useEffect(() => {
    const key = (e) => {
      if (e.ctrlKey && e.code === 'KeyC') { quit(); return }
      if (MODIFIERS.has(e.key)) return
      if (any || e.key === 'q' || e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); quit() }
    }
    window.addEventListener('keydown', key, true)
    return () => window.removeEventListener('keydown', key, true)
  }, [quit, any])
}

function useFrames(draw, on = true) {
  const latest = useRef(draw)
  latest.current = draw
  useEffect(() => {
    if (!on) return
    let raf = 0, last = -Infinity
    const tick = (t) => {
      raf = requestAnimationFrame(tick)
      if (t - last < 1000 / FPS - 1) return
      last = t
      latest.current(t)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [on])
}

const Hint = ({ children }) => <p className="kol-terminal-dim">{children}</p>

function Runs({ lines }) {
  return (
    <div className="whitespace-pre" aria-hidden>
      {lines.map((line, y) => (
        <div key={y}>
          {line.length ? line.map((r, i) => (
            <span key={i} style={{ color: r.fg ?? undefined, background: r.bg ?? undefined, fontWeight: r.bold ? 'bold' : undefined }}>{r.text}</span>
          )) : ' '}
        </div>
      ))}
    </div>
  )
}

function AnsiView({ name, lines, quit }) {
  useQuitKeys(quit, true)
  return (
    <figure aria-label={name}>
      <Runs lines={lines} />
      <Hint>{name}   any key leaves</Hint>
    </figure>
  )
}

export async function ansi(argv, io) {
  const file = argv[1]
  if (!file) { io.err(`usage: ${ansi.help.usage}`); return 1 }
  let text
  try { text = await io.fs.read(file, { env: io.env }) } catch (e) { io.err(`ansi: ${e.message}`); return 1 }
  const lines = cropRuns(parseAnsi(text), colsOf(io))
  if (io.piped || !io.view) { plainOf(lines).forEach((l) => io.out(l)); return 0 }
  await io.view(({ quit }) => <AnsiView name={file} lines={lines} quit={quit} />)
  return io.signal?.aborted ? 130 : 0
}
ansi.help = {
  line: 'draw ANSI art (colours and blocks) from a file',
  usage: 'ansi <file>   try ansi /art/kolkrabbi.ans',
}

const GLYPHS = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿ0123456789ÆÐÞÖ:=*+-<>'
const STEP_MS = 80
const TRAIL = 8
const glyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
const TONE = [
  { color: 'var(--kol-terminal-fg)', fontWeight: 'bold' },
  { color: 'var(--kol-terminal-accent)' },
  { color: 'var(--kol-terminal-accent-2, var(--kol-terminal-accent))' },
  { color: 'var(--kol-terminal-dim)' },
]
const toneAt = (age) => (age === 0 ? 0 : age < 3 ? 1 : age < 6 ? 2 : 3)

export function matrixRows(drops, H) {
  return Array.from({ length: H }, (_, y) => {
    const runs = []
    drops.forEach((d) => {
      const lit = y <= d && y > d - TRAIL
      const tone = lit ? toneAt(d - y) : -1
      const ch = lit ? glyph() : ' '
      const last = runs[runs.length - 1]
      if (last && last.tone === tone) last.text += ch
      else runs.push({ tone, text: ch })
    })
    return runs
  })
}

function MatrixView({ W, H, still, quit }) {
  useQuitKeys(quit, true)
  const drops = useRef(null)
  if (!drops.current) drops.current = Array.from({ length: W }, () => Math.floor(Math.random() * H * 2) - H)
  const [rows, setRows] = useState(() => matrixRows(drops.current, H))
  const since = useRef(0)
  const prev = useRef(0)
  useFrames((t) => {
    since.current += prev.current ? t - prev.current : 0
    prev.current = t
    while (since.current >= STEP_MS) {
      since.current -= STEP_MS
      drops.current = drops.current.map((d) => (d > H + TRAIL ? -Math.floor(Math.random() * H) : d + 1))
    }
    setRows(matrixRows(drops.current, H))
  }, !still)
  return (
    <figure aria-label="Matrix rain">
      <div className="whitespace-pre" aria-hidden>
        {rows.map((runs, y) => (
          <div key={y}>{runs.map((r, i) => (r.tone < 0 ? r.text : <span key={i} style={TONE[r.tone]}>{r.text}</span>))}</div>
        ))}
      </div>
      <Hint>any key leaves</Hint>
    </figure>
  )
}

export async function matrix(_, io) {
  const W = colsOf(io), H = ROWS
  if (io.piped || !io.view) { matrixRows(Array.from({ length: W }, () => Math.floor(Math.random() * H)), H).forEach((r) => io.out(r.map((x) => x.text).join(''))); return 0 }
  await io.view(({ quit }) => <MatrixView W={W} H={H} still={prefersReducedMotion()} quit={quit} />)
  return io.signal?.aborted ? 130 : 0
}
matrix.help = {
  line: 'falling characters until any key; still under reduced motion',
  usage: 'matrix',
}

function FramesView({ name, frames, fps, cols, still, quit }) {
  useQuitKeys(quit)
  const [at, setAt] = useState(0)
  const start = useRef(null)
  useFrames((t) => {
    if (start.current == null) start.current = t
    setAt(Math.floor(((t - start.current) * fps) / 1000) % frames.length)
  }, !still && frames.length > 1)
  const frame = frames[at].map((l) => [...l].slice(0, cols).join(''))
  return (
    <figure aria-label={name}>
      <div className="whitespace-pre" aria-hidden>{frame.join('\n')}</div>
      <Hint>{name}   frame {at + 1} of {frames.length}   q or Esc leaves</Hint>
    </figure>
  )
}

export async function asciimation(argv, io) {
  const file = argv[1]
  let text
  if (!file) text = ART_FILES['squid.txt']
  else {
    try { text = await io.fs.read(file, { env: io.env }) } catch (e) { io.err(`asciimation: ${e.message}`); return 1 }
  }
  const { fps, frames } = splitFrames(text)
  if (!frames.length) { io.err(`asciimation: ${file} holds no frames`); return 1 }
  const name = file ?? 'squid.txt'
  if (io.piped || !io.view) { frames[0].forEach((l) => io.out(l)); return 0 }
  await io.view(({ quit }) => <FramesView name={name} frames={frames} fps={fps} cols={colsOf(io)} still={prefersReducedMotion()} quit={quit} />)
  return io.signal?.aborted ? 130 : 0
}
asciimation.help = {
  line: 'play a frame file; frames split by a line of ---, first line fps N',
  usage: 'asciimation [file]   with no file, a squid swims',
}
