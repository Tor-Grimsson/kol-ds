import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { keyOfEvent, keysOf } from './keys.js'
import { paint } from './paint.js'
import { parseFrame } from './screen.js'
import { DEFAULT_THEME } from './themes.js'

const ROWS = { s: 22, m: 32, l: 42 }
const NAMES = { s: 'Small', m: 'Medium', l: 'Large' }
const INKS = ['ground', 'ink', 'dim', 'red', 'green', 'yellow', 'blue', 'purple', 'cyan', 'black']
const LINE = 18 / 13

/**
 * TerminalWindow: A terminal program running on the page. It stands in a window with its name, stop and run, and three sizes.
 *
 * The program is the one a terminal runs (`@kolkrabbi/kol-terminal/run`): it draws frames of text and answers keys. It starts
 * when the window is scrolled into view, pauses when it leaves, and takes keys only while the window has the focus:
 * a click gives it, Ctrl+] or a click outside gives the keys back to the page.
 *
 * `frameless` is the program alone, filling the box it is put in: no head, no sizes, no line round it. With no Run to press
 * again, a program that asks to quit stays on.
 *
 * `fill` keeps the head and takes the whole box, with no line round it: S, M and L are then the size of the letters.
 *
 * @param {object}   program             `{ title, about, keys, start({ cols, rows, draw, exit }) }`; make it outside the component or in a `useMemo`, a new object starts again
 * @param {'s'|'m'|'l'} [size='m']       the size it opens at: more columns and rows, the letters the same; with `fill`, larger letters
 * @param {boolean}  [frameless=false]   the program alone, as wide and as high as its box
 * @param {boolean}  [fill=false]        as wide and as high as its box, the head kept
 * @param {string}   [theme='kol']       one of `THEMES`
 * @param {string}   [className]         extra classes on the window
 */
export function TerminalWindow({ program, size: first = 'm', frameless = false, fill = false, theme = DEFAULT_THEME, className = '' }) {
  const hint = useId()
  const stage = useRef(null)
  const canvas = useRef(null)
  const inks = useRef(null)
  const input = useRef(null)
  const app = useRef(null)
  const frame = useRef('')
  const grid = useRef(null)
  const [size, setSize] = useState(first)
  const [seen, setSeen] = useState(false)
  const [run, setRun] = useState(0)
  const [state, setState] = useState('waiting')
  const [error, setError] = useState('')
  const [held, setHeld] = useState(false)
  const [ring, setRing] = useState(false)
  const pressed = useRef(false)
  useEffect(() => {
    const key = (e) => { if (e.key === 'Tab') pressed.current = false }
    window.addEventListener('keydown', key, true)
    return () => window.removeEventListener('keydown', key, true)
  }, [])

  const redraw = useCallback(() => {
    const g = grid.current, cv = canvas.current
    if (!g || !cv) return
    const ink = Object.fromEntries([...inks.current.children].map((el, i) => [INKS[i], getComputedStyle(el).color]))
    paint(cv.getContext('2d'), parseFrame(frame.current).slice(0, g.rows), { ...g, ink })
  }, [])

  const measure = useCallback(() => {
    const box = stage.current, cv = canvas.current
    const { fontFamily, fontSize } = getComputedStyle(box)
    const dpr = window.devicePixelRatio || 1
    const ctx = cv.getContext('2d')
    const px = parseFloat(fontSize) * dpr
    ctx.font = `400 ${px}px ${fontFamily}`
    const w = Math.max(1, Math.round(ctx.measureText('0').width)), h = Math.round(Math.round(parseFloat(fontSize) * LINE) * dpr)
    const cols = Math.max(20, Math.floor((box.clientWidth * dpr) / w)), rows = frameless || fill ? Math.max(4, Math.floor((box.clientHeight * dpr) / h)) : ROWS[size]
    const was = grid.current
    grid.current = { cols, rows, w, h, line: Math.max(1, Math.round(dpr)), size: px, family: fontFamily }
    if (cv.width !== cols * w || cv.height !== rows * h) {
      cv.width = cols * w
      cv.height = rows * h
      cv.style.width = `${(cols * w) / dpr}px`
      cv.style.height = `${(rows * h) / dpr}px`
    }
    if (was && (was.cols !== cols || was.rows !== rows)) app.current?.resize?.(cols, rows)
    redraw()
  }, [size, frameless, fill, redraw])

  useLayoutEffect(() => {
    measure()
    const box = new ResizeObserver(measure)
    box.observe(stage.current)
    const look = new MutationObserver(redraw)
    look.observe(document.documentElement, { attributes: true })
    const mode = matchMedia('(prefers-color-scheme: dark)')
    mode.addEventListener('change', redraw)
    let live = true
    const { fontFamily, fontSize } = getComputedStyle(stage.current)
    Promise.all([400, 700].map((wt) => document.fonts.load(`${wt} ${fontSize} ${fontFamily}`))).then(() => live && measure(), () => {})
    return () => { live = false; box.disconnect(); look.disconnect(); mode.removeEventListener('change', redraw) }
  }, [measure, redraw, theme])

  useEffect(() => {
    const watch = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); app.current?.resume?.() } else app.current?.pause?.()
    })
    watch.observe(stage.current)
    return () => watch.disconnect()
  }, [])

  useEffect(() => {
    if (!seen || run < 0) return undefined
    let mine = null, over = false
    const end = (code = 0, e = null) => {
      if (over || (frameless && !e)) return
      over = true
      mine?.stop?.()
      app.current = null
      setError(e ? e.message : '')
      setState('stopped')
    }
    setError('')
    setState('running')
    const { cols, rows } = grid.current
    const draw = (text, { typing = false } = {}) => {
      if (over) return
      frame.current = text
      if (input.current) input.current.inputMode = typing ? 'text' : 'none'
      redraw()
    }
    try {
      mine = program.start({ cols, rows, draw, exit: end })
      if (over) mine?.stop?.()
      else app.current = mine
    } catch (e) { end(1, e) }
    return () => { if (!over) { over = true; mine?.stop?.(); app.current = null } }
  }, [program, seen, run, frameless, redraw])

  const send = (key) => { try { app.current?.key?.(key) } catch (e) { stop(e) } }
  const stop = (e) => {
    app.current?.stop?.()
    app.current = null
    setError(e?.message ?? '')
    setState('stopped')
    setRun(-1)
  }
  const again = () => { frame.current = ''; setRun((n) => Math.abs(n) + 1) }
  const running = state === 'running'

  return (
    <section className={`kol-terminal kol-terminal-window ${className}`.trim()} data-variant="window" data-frameless={frameless} data-fill={fill} data-open="true" data-size={size} data-held={held} data-ring={ring} onPointerDownCapture={() => { pressed.current = true }} data-terminal-theme={theme} aria-label={`${program.title}, running in a terminal`}>
      {!frameless && <header className="kol-terminal-head">
        <p className="kol-terminal-window-name">
          <b>{program.title}</b>
          <span className="kol-terminal-dim" role="status">{error || (running ? 'Running' : state === 'stopped' ? 'Stopped' : '')}</span>
          <span className="kol-terminal-dim kol-terminal-window-hint" id={hint} data-on={held}>Ctrl+] leaves</span>
        </p>
        <div className="kol-tui-tabs">
          <button type="button" onClick={() => (running ? stop() : again())}>{running ? 'Stop' : 'Run'}</button>
          <span className="kol-tui-sep" aria-hidden="true">│</span>
          {Object.keys(ROWS).map((s) => (
            <button key={s} type="button" data-on={size === s} aria-pressed={size === s} aria-label={NAMES[s]} onClick={() => setSize(s)}>{s.toUpperCase()}</button>
          ))}
        </div>
      </header>}
      <div
        ref={stage}
        className="kol-terminal-window-stage"
        onClick={(e) => {
          const g = grid.current, r = canvas.current.getBoundingClientRect()
          const col = Math.floor(((e.clientX - r.left) / r.width) * g.cols), row = Math.floor(((e.clientY - r.top) / r.height) * g.rows)
          if (running && col >= 0 && col < g.cols && row >= 0 && row < g.rows) { try { app.current?.click?.(col, row) } catch (err) { stop(err) } }
          input.current.focus({ preventScroll: true })
        }}
      >
        <canvas ref={canvas} role="img" aria-label={`${program.title}. ${program.about ?? ''}`} data-stopped={state === 'stopped'} />
        <textarea
          ref={input}
          className="kol-terminal-window-keys"
          aria-label={`Keys for ${program.title}`}
          aria-describedby={hint}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          inputMode="none"
          rows={1}
          defaultValue=" "
          onFocus={() => { setHeld(true); setRing(!pressed.current); pressed.current = false }}
          onBlur={() => { setHeld(false); setRing(false) }}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing || !running) return
            const key = keyOfEvent(e)
            if (key === 'ctrl+]') { e.preventDefault(); e.currentTarget.blur(); return }
            if (!key) return
            e.preventDefault()
            e.stopPropagation()
            send(key)
          }}
          onInput={(e) => {
            const { data, inputType, isComposing } = e.nativeEvent
            if (isComposing) return
            const typed = inputType === 'deleteContentBackward' ? '\x7f' : data ?? ''
            e.currentTarget.value = ' '
            for (const key of keysOf(typed)) send(key)
          }}
          onCompositionEnd={(e) => { e.currentTarget.value = ' '; for (const key of keysOf(e.data)) send(key) }}
          onPaste={(e) => {
            e.preventDefault()
            const text = e.clipboardData.getData('text/plain')
            if (app.current?.paste) { try { app.current.paste(text) } catch (err) { stop(err) } }
            else for (const key of keysOf(text)) send(key)
          }}
        />
        {frameless && <p className="kol-terminal-window-aside" role="status" data-on={held || !!error} data-error={!!error}><span id={hint}>{error || 'Ctrl+] leaves'}</span></p>}
        <span ref={inks} aria-hidden="true" hidden>{INKS.map((name) => <i key={name} data-ink={name} />)}</span>
      </div>
      {program.keys?.some((k) => k.touch) && (
        <div className="kol-terminal-window-touch">
          {program.keys.filter((k) => k.touch).map((k) => <button key={k.key} type="button" disabled={!running} onClick={() => send(k.key)}>{k.touch}</button>)}
        </div>
      )}
    </section>
  )
}
