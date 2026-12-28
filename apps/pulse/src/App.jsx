import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { figletLines } from '@kolkrabbi/kol-terminal/figlet'
import { shadowCells, composeUnder } from '@kolkrabbi/kol-terminal/cells'
import { OCTOPUS, TerminalWindow } from '@kolkrabbi/kol-terminal'
import { pulse } from '@kolkrabbi/kol-pulse/program'
import '@kolkrabbi/kol-terminal/kol-terminal.css'

const RUN = 'npx @kolkrabbi/kol-pulse'
const KEEP = 'kol-pulse-history'
const PULSE = pulse({
  name: '',
  load: () => { try { return JSON.parse(localStorage.getItem(KEEP) || '[]').slice(-500) } catch { return [] } },
  save: (history) => { try { localStorage.setItem(KEEP, JSON.stringify(history)) } catch { return } },
})

const BRAILLE = [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [0, 3], [1, 3]]
const HALVES = { '█': [1, 1], '▀': [1, 0], '▄': [0, 1] }
let rowsOnce = null
const bannerRows = () => (rowsOnce ??= figletLines('Kolkrabbi', 'TG Gullhamrar 16').then((l) => composeUnder(shadowCells(l, 'hatch'), OCTOPUS)))

function hatch(ctx, ink, px) {
  const t = document.createElement('canvas')
  const n = Math.max(3, Math.round(px / 2))
  t.width = t.height = n
  const c = t.getContext('2d')
  c.strokeStyle = ink
  c.lineWidth = Math.max(1, n / 3)
  c.beginPath(); c.moveTo(0, n); c.lineTo(n, 0); c.moveTo(-n / 2, n / 2); c.lineTo(n / 2, -n / 2); c.moveTo(n / 2, n * 1.5); c.lineTo(n * 1.5, n / 2); c.stroke()
  return ctx.createPattern(t, 'repeat')
}

function Banner() {
  const wrap = useRef(null)
  const canvas = useRef(null)
  const tones = useRef(null)
  const [rows, setRows] = useState(null)
  useEffect(() => { bannerRows().then(setRows, () => setRows([])) }, [])
  useLayoutEffect(() => {
    if (!rows?.length) return undefined
    const draw = () => {
      const cols = Math.max(...rows.map((r) => r.length))
      const dpr = window.devicePixelRatio || 1
      const px = Math.max(1, Math.floor((wrap.current.clientWidth * dpr) / cols))
      const cv = canvas.current
      cv.width = cols * px
      cv.height = rows.length * px * 2
      cv.style.width = `${cv.width / dpr}px`
      const [ink, dim, art] = [...tones.current.children].map((el) => getComputedStyle(el).color)
      const ctx = cv.getContext('2d')
      ctx.clearRect(0, 0, cv.width, cv.height)
      const shade = hatch(ctx, dim, px)
      const half = (x, y, which, style) => { ctx.fillStyle = style; ctx.fillRect(x * px, (y * 2 + which) * px, px, px) }
      rows.forEach((row, y) => row.forEach((cell, x) => {
        const [top, bot] = HALVES[cell.ch] ?? [0, 0]
        if (cell.k === 'fill') {
          if (top) half(x, y, 0, ink); else if (cell.bg === 'shadow') half(x, y, 0, shade)
          if (bot) half(x, y, 1, ink); else if (cell.bg === 'shadow') half(x, y, 1, shade)
        } else if (cell.k === 'shadow' || cell.k === 'outline') {
          if (top) half(x, y, 0, shade)
          if (bot) half(x, y, 1, shade)
        } else if (cell.k === 'art') {
          const bits = cell.ch.codePointAt(0) - 0x2800
          if (bits <= 0 || bits > 0xff) return
          ctx.fillStyle = art
          const d = px / 2
          BRAILLE.forEach(([dx, dy], i) => { if (bits & (1 << i)) ctx.fillRect(x * px + dx * d + d * 0.15, y * px * 2 + dy * d + d * 0.15, d * 0.7, d * 0.7) })
        }
      }))
    }
    draw()
    const ro = new ResizeObserver(draw)
    ro.observe(wrap.current)
    const mq = matchMedia('(prefers-color-scheme: dark)')
    mq.addEventListener('change', draw)
    return () => { ro.disconnect(); mq.removeEventListener('change', draw) }
  }, [rows])
  return (
    <div ref={wrap} className="w-full">
      <span ref={tones} aria-hidden className="hidden"><i className="text-surface-on-primary" /><i className="text-oq-40" /><i className="text-[var(--kol-palette-blue)]" /></span>
      <canvas ref={canvas} role="img" aria-label="Kolkrabbi, over an octopus" className="mx-auto block max-w-full" />
    </div>
  )
}

function RunLine() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    await navigator.clipboard.writeText(RUN)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <div className="flex items-center justify-between gap-4 bg-oq-06 px-4 py-3">
      <code data-run>{RUN}</code>
      <button type="button" onClick={copy} className="text-oq-64 hover:text-surface-on-primary">{copied ? 'copied' : 'copy'}</button>
    </div>
  )
}

export default function App() {
  return (
    <main className="min-h-svh bg-surface-primary font-mono text-sm text-surface-on-primary">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-12">
        <Banner />
        <header className="flex flex-col gap-3">
          <h1 className="font-bold">pulse</h1>
          <p className="max-w-2xl">A site&apos;s visitors and deploys, live in the terminal.</p>
          <p className="max-w-2xl text-oq-64">One command draws today, who is on now, this week against the week before, each app&apos;s share and the last deploys. It reads the feed every 30 seconds and redraws.</p>
        </header>
        <RunLine />
        <section className="flex flex-col gap-3">
          <p className="text-oq-64">The studio&apos;s own sites, from the live feed.</p>
          <TerminalWindow program={PULSE} />
        </section>
        <section className="flex max-w-2xl flex-col gap-3">
          <p>Your own sites need a key. Write to the studio at <a className="underline" href="mailto:hello@kolkrabbi.io">hello@kolkrabbi.io</a>. With the key after <code>--key</code>, the dashboard shows your sites alone.</p>
          <p className="text-oq-64">Node 18 or newer.</p>
        </section>
      </div>
    </main>
  )
}
