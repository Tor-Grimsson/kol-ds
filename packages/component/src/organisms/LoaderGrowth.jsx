import { useEffect, useRef } from 'react'
import { Growth, densityFrom, mulberry32, orbCanvas, outline, pathCanvas, pathRing } from '@kolkrabbi/kol-growth'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion.js'
import { claimIntro, endIntro, hideLoaderApp, releaseIntro } from '../utilities/loaderApp.js'

const ORB_PARAMS = { minGap: 6, maxGap: 24, contrast: 1.4, growth: 2.5 }
const WAVE = { ms: 24000, a: 9, l: 640 }
const INTRO_PARAMS = { minGap: 5, maxGap: 18, contrast: 1.2, growth: 5 }
const MARK_MS = 3800, REST_MS = 4000, BREATH_MS = 2000, RELEASE_MS = 4000

const shapeCanvas = (shape, w, h, fit, W) => {
  if (typeof shape === 'function') return shape(w, h)
  if (shape === 'orb' || !shape) return orbCanvas(w / h, W)
  return pathCanvas(shape, w / h, fit, W)
}

/**
 * LoaderGrowth: The app loader's growing line. One `<canvas>` filling its box, a closed line growing into `shape` on
 * `@kolkrabbi/kol-growth`; with `intro` it claims the app loader's intro (`utilities/loaderApp.js`), hides the loader on
 * its first frame and ends the intro when the line has grown out to the orb. `GrowthLineStage` until 2026-12-31.
 */
export default function LoaderGrowth({ shape = 'orb', fit, params = ORB_PARAMS, cap, pointer = true, seed, wave = WAVE, intro = false, onIntroBreath, onIntroEnd, className = '' }) {
  const ref = useRef(null)
  const reduced = usePrefersReducedMotion()
  const key = JSON.stringify([typeof shape === 'function' ? null : shape, fit, params, cap, pointer, seed, wave, intro, reduced])
  const shapeRef = useRef(shape)
  shapeRef.current = shape
  const endRef = useRef(onIntroEnd)
  endRef.current = onIntroEnd
  const breathRef = useRef(onIntroBreath)
  breathRef.current = onIntroBreath

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return undefined
    const k = fit ?? (intro ? 0.5 : 0.6)
    const drift = wave && !reduced ? wave : null
    const capOf = () => cap ?? Math.round(w * h / 90)
    let sim = null, raf = 0, w = 0, h = 0, dpr = 1, it = null, orbed = false
    let claim = false
    let ptr = null, sm = null
    const force = pointer && !reduced
    const fitCanvas = () => {
      const r = canvas.getBoundingClientRect()
      w = Math.max(1, r.width); h = Math.max(1, r.height); dpr = Math.min(2, window.devicePixelRatio || 1)
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr)
      canvas.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const masks = () => {
      const src = shapeCanvas(shapeRef.current, w, h, k, canvas.width)
      const m = document.createElement('canvas'); m.width = canvas.width; m.height = canvas.height
      const g = m.getContext('2d', { willReadFrequently: true })
      if (src) g.drawImage(src, 0, 0, m.width, m.height)
      const img = g.getImageData(0, 0, m.width, m.height), d = img.data
      for (let i = 0; i < d.length; i += 4) { d[i + 3] = 255 - (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]); d[i] = d[i + 1] = d[i + 2] = 0 }
      g.putImageData(img, 0, 0)
      it.mask = m
      it.layer = document.createElement('canvas'); it.layer.width = canvas.width; it.layer.height = canvas.height
    }
    const end = () => { it = null; if (claim) { claim = false; endIntro() } endRef.current?.() }
    const start = () => {
      fitCanvas()
      const src = shapeCanvas(shapeRef.current, w, h, k)
      if (!src) return false
      sim = new Growth({ w, h, density: densityFrom(src), rand: typeof seed === 'number' ? mulberry32(seed) : Math.random, cap: capOf() })
      sim.setParams({ bleed: 48, settle: 60, ...(intro && !reduced ? INTRO_PARAMS : params) })
      const ring = seed === 'outline' && (typeof shapeRef.current === 'string' && shapeRef.current !== 'orb' ? pathRing(shapeRef.current, w / h, k) : outline(sim.density))
      const seedAt = (...centre) => (ring ? sim.seed({ points: ring, inset: sim.minGap }) : sim.seed(...centre))
      if (intro && !reduced) {
        seedAt(0.5, 0.5)
        const probe = document.createElement('span'); probe.className = 'text-emphasis'; canvas.parentElement.append(probe)
        it = { t0: 0, ink: 1, out: 0, bright: getComputedStyle(probe).color, mark: sim.density, mix: null }
        probe.remove(); masks()
        claim = claimIntro()
      } else {
        seedAt()
        if (intro) { breathRef.current?.(); endRef.current?.() }
      }
      return true
    }
    const release = () => {
      orbed = true
      const orb = densityFrom(orbCanvas(w / h))
      it.orb = orb; it.mix = { cols: orb.cols, rows: orb.rows, data: new Float32Array(orb.data.length) }
      sim.density = it.mix
      sim.setParams(params)
      sim.full = false; sim.heat.fill(1); sim.hot = sim.x.length
    }
    const blend = (u) => {
      const a = it.mark.data, b = it.orb.data, m = it.mix.data
      if (a.length === m.length) for (let i = 0; i < m.length; i++) m[i] = a[i] + (b[i] - a[i]) * u
      else for (let i = 0; i < m.length; i++) m[i] = b[i] * u
    }
    const paint = (now) => {
      const g = canvas.getContext('2d'), ink = getComputedStyle(canvas).color
      const wv = drift && { a: drift.a, k: (2 * Math.PI) / drift.l, p: (2 * Math.PI * now) / drift.ms }
      g.clearRect(0, 0, w, h)
      if (!it) { sim.draw(g, w, h, { ink, width: 1, wave: wv }); return }
      const L = it.layer.getContext('2d')
      L.globalCompositeOperation = 'source-over'; L.setTransform(1, 0, 0, 1, 0, 0); L.clearRect(0, 0, it.layer.width, it.layer.height)
      L.setTransform(dpr, 0, 0, dpr, 0, 0); sim.draw(L, w, h, { ink: it.bright, width: 1, wave: wv })
      if (it.out > 0) { g.globalAlpha = it.out; sim.draw(g, w, h, { ink, width: 1, wave: wv }); g.globalAlpha = 1 }
      L.setTransform(1, 0, 0, 1, 0, 0); L.globalCompositeOperation = 'destination-in'; L.drawImage(it.mask, 0, 0)
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0)
      g.globalAlpha = it.ink * (1 - it.out); g.drawImage(it.layer, 0, 0)
      g.restore()
    }
    const frame = (now) => {
      let steps = !sim.full ? 2 : sim.hot > 0 ? 1 : 0
      if (it) {
        if (!it.t0) { it.t0 = now; if (claim) { claim = 'shown'; hideLoaderApp({ minMs: 0 }) } }
        const t = now - it.t0
        if (t < MARK_MS) steps = 4
        else if (t < MARK_MS + REST_MS) {
          if (!it.rest && t > MARK_MS + BREATH_MS) { it.rest = true; sim.setParams({ growth: 0 }) }
          it.ink = 0.7 + 0.3 * Math.cos((2 * Math.PI * (t - MARK_MS)) / BREATH_MS)
          if (!it.breath) { it.breath = true; breathRef.current?.() }
        } else {
          if (!it.free) { it.free = true; it.ink = 1; release() }
          const u = Math.min(1, (t - MARK_MS - REST_MS) / RELEASE_MS)
          blend(u); it.out = u
          if (u >= 1) { sim.density = it.orb; end() }
        }
      }
      if (ptr && !it) {
        const to = sm ? { x: sm.x + (ptr.x - sm.x) * 0.35, y: sm.y + (ptr.y - sm.y) * 0.35 } : { x: ptr.x, y: ptr.y }
        const speed = sm ? Math.hypot(to.x - sm.x, to.y - sm.y) : 0
        if (ptr.down || speed > 0.3) { sim.poke(to.x, to.y, ptr.down, ptr.down ? 1 : Math.min(1, speed / 6)); steps = Math.max(steps, 1) }
        sm = to
      } else sm = null
      for (let i = 0; i < steps; i++) sim.step()
      paint(now)
      raf = drift || it || ptr || !sim.full || sim.hot > 0 ? requestAnimationFrame(frame) : 0
    }
    const wake = () => { if (!raf && sim && !reduced) raf = requestAnimationFrame(frame) }
    const grow = () => {
      const t = performance.now()
      while ((!sim.full || sim.hot > 0) && performance.now() - t < 12) sim.step()
      if (!sim.full || sim.hot > 0) { raf = requestAnimationFrame(grow); return }
      raf = 0
      paint(0)
    }
    const resize = () => {
      const r = canvas.getBoundingClientRect()
      if (!sim || (Math.round(r.width) === Math.round(w) && Math.round(r.height) === Math.round(h))) return
      const ow = w, oh = h
      fitCanvas()
      const dx = (w - ow) / 2, dy = (h - oh) / 2
      for (let i = 0; i < sim.x.length; i++) { sim.x[i] += dx; sim.y[i] += dy }
      sim.w = w; sim.h = h
      sim.setParams({ cap: capOf() })
      if (it) masks()
      else { const src = orbed ? orbCanvas(w / h) : shapeCanvas(shapeRef.current, w, h, k); if (src) sim.density = densityFrom(src) }
      if (w > ow || h > oh) { sim.full = false; sim.heat.fill(0.5); sim.hot = sim.x.length }
      if (reduced) { cancelAnimationFrame(raf); raf = requestAnimationFrame(grow) } else wake()
    }
    if (start()) raf = requestAnimationFrame(reduced ? grow : frame)
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const at = (e) => {
      const r = canvas.getBoundingClientRect()
      const x = e.clientX - r.left, y = e.clientY - r.top
      return x >= 0 && y >= 0 && x <= r.width && y <= r.height ? { x, y } : null
    }
    const onMove = (e) => { const p = at(e); ptr = p && { ...p, down: ptr?.down ?? false }; if (ptr) wake() }
    const onDown = (e) => { if (e.target.closest?.('button, a, input, textarea, select, [role="menu"]')) return; const p = at(e); if (p) { ptr = { ...p, down: true }; wake() } }
    const onUp = () => { if (ptr) ptr = { ...ptr, down: false } }
    const onLeave = () => { ptr = null }
    if (force) {
      window.addEventListener('pointermove', onMove)
      window.addEventListener('pointerdown', onDown)
      window.addEventListener('pointerup', onUp)
      document.addEventListener('pointerleave', onLeave)
    }
    const mo = new MutationObserver(() => { if (!raf && sim) paint(performance.now()) })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); mo.disconnect()
      if (claim === true) releaseIntro(); else if (claim) endIntro()
      if (force) {
        window.removeEventListener('pointermove', onMove)
        window.removeEventListener('pointerdown', onDown)
        window.removeEventListener('pointerup', onUp)
        document.removeEventListener('pointerleave', onLeave)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  return <canvas ref={ref} aria-hidden="true" className={`block size-full ${className}`.trim()} />
}
