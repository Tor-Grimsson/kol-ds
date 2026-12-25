import { useEffect, useRef, useState } from 'react'
import { RAMPS, toAscii } from './art/ascii.js'

const FPS = 24

function plasma() {
  const c = typeof document !== 'undefined' ? document.createElement('canvas') : null
  if (!c) return null
  c.width = 96; c.height = 48
  const g = c.getContext('2d')
  const img = g.createImageData(c.width, c.height)
  return {
    el: c,
    step(t) {
      for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) {
        const v = Math.sin(x / 9 + t) + Math.sin(y / 6 - t * 1.3) + Math.sin((x + y) / 12 + t * 0.7) + Math.sin(Math.hypot(x - 48, y - 24) / 7 - t)
        const l = Math.round(((v + 4) / 8) * 255)
        const i = (y * c.width + x) * 4
        img.data[i] = img.data[i + 1] = img.data[i + 2] = l; img.data[i + 3] = 255
      }
      g.putImageData(img, 0, 0)
    },
  }
}

function Watch({ source, cols, ramp, quit, name }) {
  const [text, setText] = useState('')
  const [fps, setFps] = useState(0)
  const own = useRef(null)
  useEffect(() => {
    let raf = 0, last = 0, frames = 0, since = performance.now()
    if (source === 'plasma') own.current = plasma()
    const loop = (now) => {
      raf = requestAnimationFrame(loop)
      if (now - last < 1000 / FPS) return
      last = now
      const el = source === 'plasma' ? (own.current?.step(now / 900), own.current?.el) : source()
      if (el) setText(toAscii(el, cols, ramp))
      frames++
      if (now - since >= 1000) { setFps(frames); frames = 0; since = now }
    }
    raf = requestAnimationFrame(loop)
    const key = (e) => { if (e.key === 'q' || e.key === 'Escape') { e.preventDefault(); quit() } }
    window.addEventListener('keydown', key)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('keydown', key) }
  }, [source, cols, ramp, quit])
  return (
    <div data-app="watch">
      <pre className="kol-terminal-on" style={{ margin: 0, lineHeight: 1 }} aria-label={`${name}, live`}>{text || 'waiting for a frame'}</pre>
      <p className="kol-terminal-dim">{name}   {cols} cells a row   {fps} frames a second   q leaves</p>
    </div>
  )
}

/** `watch` with the host's `sources`; `watch` alone lists them. */
export function makeWatch(sources = {}) {
  return Object.assign(async ([, name, ...args], io) => {
    const all = { plasma: 'plasma', ...sources }
    if (!name) { io.out('sources. watch <name> plays one, -w cols, -r ramp (classic blocks dense dots)'); Object.keys(all).forEach((n) => io.out(`  ${n}`)); return 0 }
    const src = all[name]
    if (!src) { io.err(`watch: no source ${name}. watch lists them`); return 1 }
    const w = args.indexOf('-w'), r = args.indexOf('-r')
    const cols = Math.max(16, Math.min(Number(w >= 0 ? args[w + 1] : 0) || io.env.cols || 80, 200))
    const ramp = RAMPS[r >= 0 ? args[r + 1] : 'classic'] ?? RAMPS.classic
    if (!io.view) { io.err('watch: this host draws no views'); return 1 }
    await io.view(({ quit }) => <Watch source={src} cols={cols} ramp={ramp} quit={quit} name={name} />)
    return 0
  }, { help: { line: 'a live canvas or video as ASCII; watch lists the sources', usage: 'watch [source] [-w cols] [-r ramp]' } })
}
