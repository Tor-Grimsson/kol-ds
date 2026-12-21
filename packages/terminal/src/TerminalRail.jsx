import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { createShell, textOf } from './core/shell.js'
import { wordAt } from './core/parse.js'
import { createHistory, complete } from './core/history.js'
import { KEYMAP, keyFor } from './core/keymap.js'
import { createFs, homeProvider, HOME } from './core/fs.js'
import { TerminalEditor, TerminalScreen } from './views.jsx'

const OPEN_EVENT = 'kol-terminal-toggle'
const RUN_EVENT = 'kol-terminal-run'

/** Open (`true`), close (`false`) or flip (no argument) every TerminalRail on the page. */
export const toggleTerminal = (open) => window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: open }))

/** Open the terminal and run a command line in it. */
export const runInTerminal = (command) => window.dispatchEvent(new CustomEvent(RUN_EVENT, { detail: command }))

const hang = (line) => {
  if (!/^\s/.test(line)) return undefined
  const n = (line.match(/^.*\S\s{2,}(?=\S)/) ?? line.match(/^\s+/))[0].length
  return { paddingLeft: `${n}ch`, textIndent: `-${n}ch` }
}
const safeHref = (h) => (typeof h === 'string' && /^https?:\/\//i.test(h) ? h : null)
function Line({ line }) {
  const text = textOf(line)
  const href = typeof line === 'object' ? safeHref(line?.href) : null
  if (href) return <div><a href={href} target="_blank" rel="noreferrer noopener" className="underline underline-offset-2">{text}</a></div>
  return <div style={hang(text)}>{text || '\u00a0'}</div>
}

const MODIFIERS = new Set(['Control', 'Shift', 'Alt', 'Meta'])
const NONE = Object.freeze({})
const EMPTY = Object.freeze([])
const noStore = { getItem: () => null, setItem: () => {} }
const browserStore = () => (typeof localStorage !== 'undefined' ? localStorage : null)
const shown = (cwd) => (cwd === HOME ? '~' : cwd.startsWith(`${HOME}/`) ? `~${cwd.slice(HOME.length)}` : cwd)
const defaultPrompt = (cwd) => `guest@host ${shown(cwd).split('/').pop() || '/'} %`

/**
 * The KOL terminal: a real line reader on an edge Rail. Option+L opens it, takes focus and closes it.
 *
 * @param {object} props
 * @param {'side'|'wide'|'full'|'overlay'} [props.variant='side'] side 36rem docked from md up, wide 64rem,
 *   full the whole screen with no push, overlay the same chrome as a centred window placed by the host
 * @param {Object<string, function>} [props.programs] the host's commands, `(argv, io) => code`
 * @param {Object<string, object>} [props.mounts] the tree's providers beside `home`: list, read, write?, remove?
 * @param {function} [props.fallback] `(raw, io) => code` for a word that is not a program
 * @param {string|function} [props.prompt] the prompt text, or `(cwd) => text`
 * @param {Array<string|{text: string, href: string}>} [props.welcome] the first lines
 * @param {Array<object>} [props.keymap] keys appended to the core KEYMAP; an entry's `run(e)` fires on its key
 * @param {string} [props.storageKey='kol-cli'] prefix of the history, home and aliases keys in localStorage
 * @param {function} [props.renderApp] `(id, { close }) => node`, drawn in the body while a program's `io.openApp(id)` is open
 */
export function TerminalRail({
  variant = 'side', programs = NONE, mounts = NONE, fallback = null, prompt = defaultPrompt, welcome = EMPTY,
  keymap = EMPTY, storageKey = 'kol-cli', renderApp = null, className = '', ...rest
}) {
  const overlay = variant === 'overlay'
  const [openState, setOpen] = useState(false)
  const open = overlay || openState
  const [full, setFull] = useState(variant === 'full')
  const [lines, setLines] = useState(welcome)
  const [app, setApp] = useState(null)
  const [dir, setDir] = useState(HOME)
  const [value, setValue] = useState('')
  const [at, setAt] = useState(-1)
  const [asking, setAsking] = useState(null)
  const [running, setRunning] = useState(false)
  const [editing, setEditing] = useState(null)
  const [screen, setScreen] = useState(null)
  const [rsearch, setRsearch] = useState(null)
  const input = useRef(null)
  const scroller = useRef(null)
  const back = useRef(null)
  const stop = useRef(null)
  const lastLink = useRef(null)
  const tabs = useRef({ value: '', n: 0 })
  const inputId = useId()
  const PROMPT = typeof prompt === 'function' ? prompt(dir) : prompt
  const table = useMemo(() => [...KEYMAP, ...keymap], [keymap])
  const tableRef = useRef(table)
  tableRef.current = table
  const store = useMemo(() => browserStore(), [])
  const history = useMemo(() => createHistory(store, `${storageKey}-history`), [store, storageKey])
  const aliases = useMemo(() => () => { try { return JSON.parse(store?.getItem(`${storageKey}-aliases`) || '{}') } catch { return {} } }, [store, storageKey])
  const fs = useMemo(() => createFs({ home: homeProvider(store ?? noStore, `${storageKey}-home`), ...mounts }), [store, storageKey, mounts])
  const shell = useMemo(() => createShell({ programs, fallback, fs, aliases }), [programs, fallback, fs, aliases])
  const state = useRef({})
  state.current = { open, editing, app, asking, running, screen }

  const push = (...ls) => setLines((l) => [...l, ...ls].slice(-600))

  useEffect(() => {
    const key = (e) => {
      const k = keyFor(e, 'global', tableRef.current)
      if (k?.id === 'toggle') {
        e.preventDefault()
        const s = state.current
        const inside = document.activeElement?.closest?.('[data-terminal-rail]')
        if (!s.open) setOpen(true)
        else if (!inside || overlay) input.current?.focus()
        else setOpen(false)
        return
      }
      if (k?.id === 'full' && state.current.open && !overlay) { e.preventDefault(); setFull((f) => !f); return }
      if (k?.id === 'link' && state.current.open && lastLink.current) { e.preventDefault(); window.open(lastLink.current, '_blank', 'noopener'); return }
      if (k?.run) { e.preventDefault(); k.run(e); return }
      if (e.key === 'Escape') {
        const s = state.current
        if (s.editing) return
        if (s.asking) { (s.asking.cancel ?? s.asking.resolve)(''); setAsking(null); return }
        if (s.running && stop.current) { stop.current.abort(); return }
        if (s.app) { setApp(null); return }
        setOpen(false)
      }
    }
    const ev = (e) => setOpen((o) => (typeof e.detail === 'boolean' ? e.detail : !o))
    const runEv = (e) => { setOpen(true); pending.current = e.detail }
    window.addEventListener('keydown', key)
    window.addEventListener(OPEN_EVENT, ev)
    window.addEventListener(RUN_EVENT, runEv)
    return () => { window.removeEventListener('keydown', key); window.removeEventListener(OPEN_EVENT, ev); window.removeEventListener(RUN_EVENT, runEv) }
  }, [overlay])
  const shape = overlay ? 'overlay' : full ? 'full' : app || variant === 'wide' ? 'wide' : 'side'
  useEffect(() => {
    if (overlay) return undefined
    const root = document.documentElement
    if (open) root.dataset.terminal = shape === 'side' ? 'open' : shape
    else delete root.dataset.terminal
    return () => { delete root.dataset.terminal }
  }, [open, shape, overlay])
  const pending = useRef(null)
  useEffect(() => {
    if (!open || !pending.current) return
    const c = pending.current; pending.current = null
    exec(c)
  })

  useEffect(() => {
    if (open) { back.current = document.activeElement; setTimeout(() => input.current?.focus(), 30) }
    else if (back.current?.focus) back.current.focus()
  }, [open])
  useEffect(() => { if (!editing && !running) input.current?.focus() }, [editing, running])

  useEffect(() => { scroller.current?.scrollTo({ top: 1e6 }) }, [lines, app, screen])

  const exec = async (text) => {
    push(`${PROMPT} ${text}`)
    const ctl = new AbortController()
    stop.current = ctl
    setRunning(true)
    const io = {
      out: (l) => { if (typeof l === 'object' && safeHref(l?.href)) lastLink.current = l.href; push(l) },
      err: (l) => push(l),
      signal: ctl.signal,
      fs,
      env: { cwd: dir },
      setDir,
      openLink: (href) => { lastLink.current = safeHref(href) ?? lastLink.current; window.open(href, '_blank', 'noopener') },
      download: (href, name) => { const a = document.createElement('a'); a.href = href; a.download = name; a.rel = 'noopener'; a.click() },
      ask: (label, { secret = false } = {}) => new Promise((resolve) => {
        setAsking({ label, secret, resolve: (v) => { push(`${label} ${secret ? '••••••' : v}`); resolve(v) } })
        ctl.signal.addEventListener('abort', () => { setAsking(null); resolve('') }, { once: true })
      }),
      edit: ({ name, text: t }) => new Promise((resolve) => setEditing({ name, text: t, resolve: (v) => { setEditing(null); resolve(v) } })),
      screen: (t) => setScreen(t),
      openApp: setApp,
      clear: () => { setLines([]); setApp(null) },
      close: () => setOpen(false),
    }
    try { await shell.exec(text, io) } finally {
      if (stop.current === ctl) stop.current = null
      setRunning(false)
      setScreen(null)
    }
  }

  const submit = async (e) => {
    e.preventDefault()
    if (rsearch) { const hit = history.list()[rsearch.i] ?? ''; setRsearch(null); setValue(''); if (hit) { history.push(hit); exec(hit) } return }
    const text = value
    setValue(''); setAt(-1)
    if (asking) { const { resolve } = asking; setAsking(null); resolve(text); return }
    if (running) return
    history.push(text)
    exec(text)
  }

  const tab = async () => {
    const el = input.current
    const cursor = el.selectionStart ?? value.length
    const { word, start, first } = wordAt(value, cursor)
    let candidates
    if (first) candidates = [...shell.names(), ...Object.keys(aliases())]
    else {
      const slash = word.lastIndexOf('/')
      const folder = slash >= 0 ? word.slice(0, slash + 1) : ''
      let entries = []
      try { entries = (await fs.list(folder || '.', { env: { cwd: dir } })).map((x) => `${folder}${x.name}${x.dir ? '/' : ''}`) } catch { entries = [] }
      candidates = entries
    }
    const { common, hits } = complete(word, candidates)
    const again = tabs.current.value === value && tabs.current.n > 0
    tabs.current = { value, n: tabs.current.n + 1 }
    if (hits.length === 1) {
      const done = hits[0] + (hits[0].endsWith('/') ? '' : ' ')
      const next = value.slice(0, start) + done + value.slice(cursor)
      setValue(next)
      requestAnimationFrame(() => el.setSelectionRange(start + done.length, start + done.length))
    } else if (hits.length > 1) {
      if (common.length > word.length) { const next = value.slice(0, start) + common + value.slice(cursor); setValue(next); requestAnimationFrame(() => el.setSelectionRange(start + common.length, start + common.length)) }
      else if (again) push(`${PROMPT} ${value}`, hits.slice(0, 60).join('  '))
    }
  }

  const keys = (e) => {
    if (e.key !== 'Tab') tabs.current = { value: '', n: 0 }
    const k = keyFor(e, 'prompt', table)
    if (!k) { if (rsearch && e.key !== 'Enter' && e.key.length > 1 && !MODIFIERS.has(e.key)) { setValue(history.list()[rsearch.i] ?? value); setRsearch(null) } return }
    const el = e.currentTarget
    const s = el.selectionStart ?? 0
    const end = el.selectionEnd ?? 0
    const put = (v, c) => { e.preventDefault(); setValue(v); requestAnimationFrame(() => el.setSelectionRange(c, c)) }
    switch (k.id) {
      case 'stop':
        if (s !== end) return
        e.preventDefault()
        if (stop.current) { stop.current.abort(); return }
        if (rsearch) { setRsearch(null); setValue(''); return }
        push(`${PROMPT} ${value}^C`); setValue(''); setAt(-1)
        return
      case 'clear': e.preventDefault(); setLines([]); return
      case 'search': {
        e.preventDefault()
        const q = rsearch ? rsearch.q : value
        const i = history.search(q, rsearch ? rsearch.i + 1 : 0)
        setRsearch({ q, i: i < 0 ? (rsearch?.i ?? -1) : i })
        if (!rsearch) setValue(q)
        return
      }
      case 'home': return put(value, 0)
      case 'end': return put(value, value.length)
      case 'cutStart': return put(value.slice(s), 0)
      case 'cutEnd': return put(value.slice(0, s), s)
      case 'cutWord': { const from = value.slice(0, s).replace(/\S+\s*$/, '').length; return put(value.slice(0, from) + value.slice(s), from) }
      case 'complete': e.preventDefault(); if (!asking) tab(); return
      case 'older':
      case 'newer': {
        if (asking) return
        e.preventDefault()
        const past = history.list()
        const n = Math.max(-1, Math.min(past.length - 1, at + (k.id === 'older' ? 1 : -1)))
        setAt(n); setValue(n < 0 ? '' : past[n])
        return
      }
      default:
        if (k.run) { e.preventDefault(); k.run(e) }
    }
  }

  const label = rsearch ? `(search) '${rsearch.q}':` : asking ? asking.label : running ? '' : PROMPT
  const match = rsearch ? history.list()[rsearch.i] ?? '' : null

  return (
    <aside data-terminal-rail data-open={open} data-variant={shape} aria-hidden={!open} inert={!open}
      className={`kol-terminal ${className}`.trim()} aria-label="Command line" {...rest}>
      <header className="kol-terminal-head">
        <span>{app ? `~/apps/${app}` : shown(dir)}</span>
        <span className="flex gap-3">
          {app && <button type="button" onClick={() => setApp(null)}>[close app]</button>}
          {!overlay && <button type="button" onClick={() => setFull((f) => !f)} aria-label={full ? 'Back to the side' : 'Whole screen'}>[{full ? '-' : '+'}]</button>}
          {!overlay && <button type="button" data-terminal-close onClick={() => setOpen(false)} aria-label="Close command line">[x]</button>}
        </span>
      </header>
      <div ref={scroller} className="kol-terminal-body">
        <div className="kol-terminal-lines">{lines.map((l, i) => <Line key={i} line={l} />)}</div>
        {screen != null && <TerminalScreen text={screen} />}
        {app && renderApp && (
          <section className="kol-terminal-app" aria-label={`${app} app`}>
            {renderApp(app, { close: () => { setApp(null); input.current?.focus() } })}
          </section>
        )}
      </div>
      {editing && <TerminalEditor name={editing.name} text={editing.text} done={editing.resolve} />}
      <form onSubmit={submit} className="kol-terminal-form" hidden={!!editing}>
        <label htmlFor={inputId} className={asking ? 'min-w-0 shrink' : 'shrink-0'}>{label}</label>
        <input id={inputId} ref={input} value={value} type={asking?.secret ? 'password' : 'text'}
          onChange={(e) => { setValue(e.target.value); if (rsearch) { const q = e.target.value; setRsearch({ q, i: history.search(q, 0) }) } }}
          onKeyDown={keys} autoComplete="off" spellCheck={false} placeholder={asking?.secret ? asking.label : running ? 'Ctrl+C stops it' : 'type help'} data-command className="kol-terminal-input" />
        {match != null && <span className="kol-terminal-dim min-w-0 truncate">{match}</span>}
      </form>
    </aside>
  )
}
