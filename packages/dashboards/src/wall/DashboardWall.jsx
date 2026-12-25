import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Button, Toast } from '@kolkrabbi/kol-component'
import useWallMode from './useWallMode.js'
import WindowWallItem from './WindowWallItem.jsx'
import { addDays, ago, endOf, hhmm, isoDay, mins, pad } from './time.js'

const UNDO_FOR = 10000
const evKey = (e) => `event:${e.id ?? `${e.date} ${e.time ?? ''} ${e.label}`}`
const titleOf = (kind, item) => (kind === 'event' ? item.label : item.title)

function useClock(at) {
  const [t, setT] = useState(() => new Date())
  useEffect(() => {
    if (at) return undefined
    const i = setInterval(() => setT(new Date()), 10000)
    return () => clearInterval(i)
  }, [at])
  return at ? new Date(at) : t
}

function Late() {
  return <span className="kol-dash-wall-late">Late</span>
}

function Head({ children, late }) {
  return <h2>{children}{late && <> <Late /></>}</h2>
}

function SignIn({ onSignIn }) {
  return (
    <div className="kol-dash-wall-signin">
      <p>Sign in to see this.</p>
      <Button variant="outline" onClick={onSignIn}>Sign in</Button>
    </div>
  )
}

/**
 * DashboardWall — Folio's dashboard for a big monitor. Folio's dashboard as one screen for a big monitor (DashboardWall, kol-website 2026-12-17). Today on
 * the left (clock, date, the day's events on an hour line), Now in the middle (the Working tasks large, the next five,
 * Done as one line), Pulse on the right (visitors and deploys), the week and the projects at the foot. One unit, a
 * 160th of the width or a 90th of the height, sizes everything; under 900 wide it is one column. Nothing is fetched.
 *
 * Keys: N adds, the arrows move between items (left and right between blocks), Enter opens, Space ticks a task,
 * [ and ] move an item a column (a task a lane, an event a day, a project a place), - and = size it (an event by half
 * an hour, a project by a step), Delete removes it with ten seconds to undo (⌘Z or Undo), F is wall mode, 1 to 9
 * open the pages. Wall mode is full screen, keeps the screen awake, hides the pointer after three seconds, dims from
 * 20:00 to 07:00 and shifts the layout three pixels every three minutes.
 *
 * Every change is given as what the item becomes: `(kind, next, prev)`, kind `task`, `event` or `project`.
 *
 * @param {Array<{id, title, tasks: Array<{id, title, source?, done?}>}>} lanes  the board, in column order
 * @param {string}   [working='doing']  the lane shown as Working
 * @param {string}   [done='done']      the lane shown as Done (a task with `done` is Done in any lane)
 * @param {Array<{id?, date, time, end?, label}>} events
 * @param {{week: {visitors, before}, today, online?, apps: Array<{label, visitors, before}>, deploys: Array<{project, source, state, created}>}} pulse
 * @param {Array<{id?, title, done, all}>} projects  active projects and their steps
 * @param {{today?, now?, pulse?, week?, projects?}} late   blocks whose data is late; they keep their last numbers
 * @param {Array<'pulse'|'week'|'projects'|'now'|'today'>} signedOut  blocks that need a sign-in
 * @param {(block) => void} onSignIn
 * @param {(kind, item) => void}        onAdd
 * @param {(kind, next, prev) => void}  onEdit
 * @param {(kind, next, prev) => void}  onMove    a task's `lane`, an event's `date`, a project's `index`
 * @param {(kind, item) => void}        onRemove  called once the ten seconds to undo are over
 * @param {(kind, next, prev) => void}  onToggle  a task's `done`
 * @param {Array<{value, label}>} pages  the pages behind the wall; `onPage(value)`
 * @param {{label: string}} status  the save state
 * @param {boolean}  [wallMode]  controlled wall mode, the host's word; `onWallMode(on)`
 * @param {Date|string} [now]    the clock; unset, the wall keeps its own
 */
export default function DashboardWall({
  lanes = [], working = 'doing', done = 'done', events = [], pulse, projects = [], late = {}, signedOut = [], onSignIn,
  onAdd, onEdit, onMove, onRemove, onToggle, pages = [], onPage, status, wallMode, onWallMode, now: at, className = '',
}) {
  const ref = useRef(null)
  const now = useClock(at)
  const [ownWall, setOwnWall] = useState(false)
  const wallOn = wallMode ?? ownWall
  const setWall = useCallback((on) => { if (wallMode === undefined) setOwnWall(on); onWallMode?.(on) }, [wallMode, onWallMode])
  const mode = useWallMode(wallOn, ref, now)
  const [active, setActive] = useState(null)
  const [edit, setEdit] = useState(null)
  const [said, setSaid] = useState('')
  const [pending, setPending] = useState([])
  const timers = useRef(new Map())
  const pendingRef = useRef(pending)
  pendingRef.current = pending
  const cb = useRef({})
  cb.current = { onRemove }

  const say = (text) => setSaid((s) => (s === text ? `${text} ` : text))
  const gone = new Set(pending.map((p) => p.key))
  const today = isoDay(now)
  const m = now.getHours() * 60 + now.getMinutes()

  const tasks = useMemo(() => lanes.flatMap((l) => l.tasks.map((t) => ({ ...t, lane: l.id, source: t.source ?? l.title }))), [lanes])
  const visible = tasks.filter((t) => !gone.has(`task:${t.id}`))
  const isDone = (t) => t.done || t.lane === done
  const nowTasks = visible.filter((t) => t.lane === working && !isDone(t))
  const nextTasks = visible.filter((t) => t.lane !== working && !isDone(t)).slice(0, nowTasks.length ? 5 : 8)
  const doneTasks = visible.filter(isDone)
  const evs = events.filter((e) => !gone.has(evKey(e)))
  const projs = projects.map((p, index) => ({ ...p, index })).filter((p) => !gone.has(`project:${p.id ?? p.title}`))

  const lookup = useMemo(() => {
    const map = new Map()
    tasks.forEach((t) => map.set(`task:${t.id}`, { kind: 'task', item: t }))
    events.forEach((e) => map.set(evKey(e), { kind: 'event', item: e }))
    projects.forEach((p, index) => map.set(`project:${p.id ?? p.title}`, { kind: 'project', item: { ...p, index } }))
    return map
  }, [tasks, events, projects])

  const focusKey = (key) => requestAnimationFrame(() => ref.current?.querySelector(`[data-wall-key="${CSS.escape(key)}"]`)?.focus())

  const flush = useCallback((key) => {
    const p = pendingRef.current.find((x) => x.key === key)
    clearTimeout(timers.current.get(key)); timers.current.delete(key)
    setPending((list) => list.filter((x) => x.key !== key))
    if (p) cb.current.onRemove?.(p.kind, p.item)
  }, [])

  useEffect(() => () => {
    timers.current.forEach(clearTimeout)
    pendingRef.current.forEach((p) => cb.current.onRemove?.(p.kind, p.item))
  }, [])

  const remove = (key) => {
    const hit = lookup.get(key)
    if (!hit) return
    const { kind, item } = hit
    setEdit(null)
    setPending((list) => [...list, { key, kind, item }])
    timers.current.set(key, setTimeout(() => flush(key), UNDO_FOR))
    const items = [...(ref.current?.querySelectorAll('[data-wall-key]') ?? [])]
    const at = items.findIndex((el) => el.dataset.wallKey === key)
    const near = items.slice(at + 1).concat(items.slice(0, at).reverse()).find((el) => el.dataset.wallKey !== key)
    if (near) focusKey(near.dataset.wallKey)
  }

  const undo = () => {
    const last = pending[pending.length - 1]
    if (!last) return
    clearTimeout(timers.current.get(last.key)); timers.current.delete(last.key)
    setPending((list) => list.filter((x) => x.key !== last.key))
    say(`Restored ${titleOf(last.kind, last.item)}.`)
    focusKey(last.key)
  }

  const laneIds = lanes.map((l) => l.id)
  const firstNext = laneIds.find((id) => id !== working && id !== done) ?? laneIds[0]

  const add = (kind, from) => {
    if (kind === 'event') setEdit({ kind, isNew: true, item: { label: '', date: from?.date ?? today, time: hhmm(Math.min(1380, Math.ceil(m / 30) * 30)), end: hhmm(Math.min(1439, Math.ceil(m / 30) * 30 + 60)) } })
    else if (kind === 'project') setEdit({ kind, isNew: true, item: { title: '', done: 0, all: 4 } })
    else setEdit({ kind: 'task', isNew: true, item: { title: '', source: '', lane: from?.lane && from.lane !== done ? from.lane : firstNext } })
  }

  const move = (key, dir) => {
    const hit = lookup.get(key)
    if (!hit) return
    const { kind, item } = hit
    if (kind === 'task') {
      const to = laneIds[laneIds.indexOf(item.lane) + dir]
      if (!to) return say('No lane that way.')
      onMove?.('task', { ...item, lane: to }, item)
      say(`Moved ${item.title} to ${lanes.find((l) => l.id === to)?.title ?? to}.`)
    } else if (kind === 'event') {
      const next = { ...item, date: addDays(item.date, dir) }
      onMove?.('event', next, item)
      say(`Moved ${item.label} to ${new Date(`${next.date}T00:00`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}.`)
    } else {
      const index = item.index + dir
      if (index < 0 || index >= projects.length) return say('No place that way.')
      onMove?.('project', { ...item, index }, item)
      say(`Moved ${item.title} to place ${index + 1}.`)
    }
    focusKey(key)
  }

  const size = (key, dir) => {
    const hit = lookup.get(key)
    if (!hit) return
    const { kind, item } = hit
    if (kind === 'event') {
      const end = Math.max(mins(item.time) + 15, Math.min(1439, endOf(item) + dir * 30))
      onEdit?.('event', { ...item, end: hhmm(end) }, item)
      say(`${item.label} ends at ${hhmm(end)}.`)
    } else if (kind === 'project') {
      const all = Math.max(1, item.done, item.all + dir)
      onEdit?.('project', { ...item, all }, item)
      say(`${item.title}: ${item.done} of ${all}.`)
    } else say('A task has no size.')
  }

  const toggle = (key) => {
    const hit = lookup.get(key)
    if (hit?.kind !== 'task') return
    const next = { ...hit.item, done: !isDone(hit.item) }
    onToggle?.('task', next, hit.item)
    say(`${hit.item.title} ${next.done ? 'done' : 'not done'}.`)
  }

  const open = (key) => {
    const hit = lookup.get(key)
    if (hit) setEdit({ ...hit, key, isNew: false })
  }

  const save = (next) => {
    const { kind, item, isNew, key } = edit
    setEdit(null)
    if (isNew) { onAdd?.(kind, next); say(`Added ${titleOf(kind, next)}.`) } else { onEdit?.(kind, next, item); say(`Saved ${titleOf(kind, next)}.`) }
    if (key) focusKey(key)
  }

  const keys = useRef()
  keys.current = (e) => {
    const root = ref.current
    if (!root || edit || !root.offsetParent && document.fullscreenElement !== root) return
    const t = e.target
    if (t?.closest?.('input, textarea, select, [contenteditable="true"], [role="dialog"]')) return
    const k = e.key
    if ((e.metaKey || e.ctrlKey) && k.toLowerCase() === 'z' && pending.length) { e.preventDefault(); undo(); return }
    if (e.metaKey || e.ctrlKey || e.altKey) return
    const item = t?.closest?.('[data-wall-key]')
    const inWall = !t || t === document.body || root.contains(t)
    if (!inWall) return
    const key = item?.dataset.wallKey
    const kind = key ? lookup.get(key)?.kind : undefined
    if (k === 'f' || k === 'F') { e.preventDefault(); setWall(!wallOn); say(wallOn ? 'Wall mode off.' : 'Wall mode on.'); return }
    if (k === 'n' || k === 'N') { e.preventDefault(); add(kind ?? 'task', kind && lookup.get(key).item); return }
    if (/^[1-9]$/.test(k) && pages[+k - 1]) { e.preventDefault(); onPage?.(pages[+k - 1].value); return }
    const all = [...root.querySelectorAll('[data-wall-key]')]
    if (k.startsWith('Arrow')) {
      e.preventDefault()
      if (!item) { all[0]?.focus(); return }
      const i = all.indexOf(item)
      if (k === 'ArrowDown') all[Math.min(all.length - 1, i + 1)]?.focus()
      else if (k === 'ArrowUp') all[Math.max(0, i - 1)]?.focus()
      else {
        const blocks = [...root.querySelectorAll('[data-wall-block]')].filter((b) => b.querySelector('[data-wall-key]'))
        const b = blocks.indexOf(item.closest('[data-wall-block]'))
        blocks[k === 'ArrowRight' ? Math.min(blocks.length - 1, b + 1) : Math.max(0, b - 1)]?.querySelector('[data-wall-key]')?.focus()
      }
      return
    }
    if (!key) return
    if (k === 'Enter') { e.preventDefault(); open(key) }
    else if (k === ' ') { e.preventDefault(); toggle(key) }
    else if (k === '[' || k === ']') { e.preventDefault(); move(key, k === '[' ? -1 : 1) }
    else if (k === '-' || k === '=' || k === '+') { e.preventDefault(); size(key, k === '-' ? -1 : 1) }
    else if (k === 'Delete' || k === 'Backspace') { e.preventDefault(); remove(key) }
  }

  useEffect(() => {
    const on = (e) => { if (!e.defaultPrevented) keys.current(e) }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [])

  useEffect(() => {
    const off = () => { if (wallOn && document.fullscreenElement !== ref.current) setWall(false) }
    document.addEventListener('fullscreenchange', off)
    return () => document.removeEventListener('fullscreenchange', off)
  }, [wallOn, setWall])

  const shown = active && ref.current?.querySelector(`[data-wall-key="${CSS.escape(active)}"]`) ? active : null
  const item = (key, children, extra = {}) => (
    <button type="button" className="kol-dash-wall-item" data-wall-key={key} tabIndex={(shown ?? firstKey) === key ? 0 : -1}
      onFocus={() => setActive(key)} onClick={() => open(key)} {...extra}>{children}</button>
  )

  const todays = evs.filter((e) => e.date === today).sort((a, b) => mins(a.time) - mins(b.time))
  const from = Math.min(480, Math.floor(m / 60) * 60, ...todays.map((e) => Math.floor(mins(e.time) / 60) * 60))
  const to = Math.max(1080, Math.min(1440, Math.floor(m / 60) * 60 + 60), ...todays.map((e) => endOf(e)))
  const y = (x) => `${((x - from) / (to - from)) * 100}%`
  const hours = []
  for (let h = from; h <= to; h += 120) hours.push(h)

  const monday = new Date(`${today}T00:00`)
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7))
  const week = Array.from({ length: 7 }, (_, i) => addDays(isoDay(monday), i))

  const topApp = Math.max(1, ...(pulse?.apps ?? []).map((a) => a.visitors))
  const seen = new Set()
  const deploys = (pulse?.deploys ?? []).filter((d) => !seen.has(d.project) && seen.add(d.project)).slice(0, 6)
  const firstKey = todays[0] ? evKey(todays[0]) : nowTasks[0] ? `task:${nowTasks[0].id}` : nextTasks[0] ? `task:${nextTasks[0].id}` : null
  const out = (b) => signedOut.includes(b)
  const lastUndo = pending[pending.length - 1]

  return (
    <div ref={ref} className={`kol-dash-wall ${className}`.trim()} data-dashboard-wall data-wall={wallOn || undefined}
      data-pointer={mode.pointer ? undefined : 'hidden'} data-dim={mode.dim || undefined} data-shift={mode.step}>
      <div className="kol-dash-wall-grid" style={wallOn ? { transform: `translate(${mode.shift[0]}px, ${mode.shift[1]}px)` } : undefined}>
        <h1 className="sr-only">Dashboard</h1>
        <section className="kol-dash-wall-today" data-wall-block="today" aria-labelledby="kol-dash-wall-today">
          <h2 id="kol-dash-wall-today" className="sr-only">Today{late.today && ', late'}</h2>
          <p className="kol-dash-wall-clock"><time dateTime={now.toISOString()}>{pad(now.getHours())}:{pad(now.getMinutes())}</time></p>
          <p className="kol-dash-wall-date">{now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}{late.today && <> <Late /></>}</p>
          {out('today') ? <SignIn onSignIn={() => onSignIn?.('today')} /> : (
            <div className="kol-dash-wall-hours">
              {hours.map((h) => (
                <div key={h} aria-hidden="true">
                  <i style={{ top: y(h) }} />
                  <b className="kol-dash-wall-small kol-dash-wall-num" style={{ top: y(h) }}>{pad(h / 60)}</b>
                </div>
              ))}
              <ol aria-label="Today's events">
                {todays.map((e) => {
                  const dur = endOf(e) - mins(e.time)
                  const k = evKey(e)
                  return (
                    <li key={k} className="kol-dash-wall-ev" data-past={endOf(e) <= m || undefined} data-tight={dur / (to - from) < 0.09 || undefined}
                      style={{ top: `calc(${y(mins(e.time))} + 1px)`, height: `calc(${(dur / (to - from)) * 100}% - 2px)` }}>
                      {item(k, <><span>{e.label}</span><span className="kol-dash-wall-num kol-dash-wall-quiet">{e.time}</span></>, { 'aria-label': `${e.label}, ${e.time} to ${hhmm(endOf(e))}` })}
                    </li>
                  )
                })}
              </ol>
              <div className="kol-dash-wall-nowline" style={{ top: y(m) }} aria-hidden="true" />
            </div>
          )}
        </section>

        <section className="kol-dash-wall-now" data-wall-block="now" data-free={!nowTasks.length || undefined}>
          {out('now') ? <><Head>Working</Head><SignIn onSignIn={() => onSignIn?.('now')} /></> : (
            <>
              {nowTasks.length > 0 && (
                <div>
                  <Head late={late.now}>Working</Head>
                  <ul className="kol-dash-wall-working">
                    {nowTasks.map((t) => <li key={t.id}>{item(`task:${t.id}`, t.title)}</li>)}
                  </ul>
                </div>
              )}
              <div>
                <Head late={late.now && !nowTasks.length}>Next</Head>
                <ul className="kol-dash-wall-next">
                  {nextTasks.map((t) => (
                    <li key={t.id}>{item(`task:${t.id}`, <><span>{t.title}</span><span className="kol-dash-wall-small">{t.source}</span></>, { 'aria-label': `${t.title}, from ${t.source}` })}</li>
                  ))}
                </ul>
              </div>
              {doneTasks.length > 0 && (
                <p className="kol-dash-wall-done kol-dash-wall-small">
                  Done: {doneTasks.map((t, i) => <span key={t.id}>{i > 0 && ', '}{item(`task:${t.id}`, t.title, { 'aria-label': `${t.title}, done` })}</span>)}
                </p>
              )}
            </>
          )}
        </section>

        <section className="kol-dash-wall-pulse" data-wall-block="pulse">
          <div>
            <Head late={late.pulse}>Visitors, last 7 days</Head>
            {out('pulse') ? <SignIn onSignIn={() => onSignIn?.('pulse')} /> : pulse && (
              <>
                <div className="kol-dash-wall-big">
                  <strong className="kol-dash-wall-num">{pulse.week.visitors}</strong>
                  <span className="kol-dash-wall-quiet">{pulse.week.before} the week before, {pulse.today} today{pulse.online != null && `, ${pulse.online} online now`}</span>
                </div>
                <ul aria-label="Visitors by app">
                  {pulse.apps.map((a) => (
                    <li key={a.label} className="kol-dash-wall-app kol-dash-wall-num">
                      <span>{a.label}</span>
                      <u aria-hidden="true" style={{ width: `${(a.visitors / topApp) * 100}%` }} />
                      <span>{a.visitors}</span>
                      <span className="kol-dash-wall-small">was {a.before}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
          {!out('pulse') && pulse && (
            <div>
              <Head late={late.pulse}>Deploys</Head>
              <ul>
                {deploys.map((d) => (
                  <li key={d.project} className="kol-dash-wall-dep">
                    <span>{d.project}</span>
                    {d.state === 'ERROR' ? <span className="kol-dash-wall-bad">Failed</span> : <span className="kol-dash-wall-small">{d.source}</span>}
                    <span className="kol-dash-wall-small kol-dash-wall-num">{ago(now, d.created)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <div className="kol-dash-wall-foot">
          <section data-wall-block="week" aria-labelledby="kol-dash-wall-week">
            <h2 id="kol-dash-wall-week" className="sr-only">This week{late.week && ', late'}</h2>
            {out('week') ? <SignIn onSignIn={() => onSignIn?.('week')} /> : (
              <ol className="kol-dash-wall-week">
                {week.map((d) => (
                  <li key={d} data-on={d === today || undefined} aria-current={d === today ? 'date' : undefined}>
                    <h3>{new Date(`${d}T00:00`).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric' })}</h3>
                    <ul>
                      {evs.filter((e) => e.date === d).sort((a, b) => mins(a.time) - mins(b.time)).map((e) => (
                        <li key={evKey(e)}>{item(evKey(e), <><span className="kol-dash-wall-num kol-dash-wall-quiet">{e.time}</span><span>{e.label}</span></>)}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            )}
          </section>
          <section data-wall-block="projects">
            <Head late={late.projects}>Projects</Head>
            {out('projects') ? <SignIn onSignIn={() => onSignIn?.('projects')} /> : (
              <ul>
                {projs.map((p) => (
                  <li key={p.id ?? p.title}>
                    {item(`project:${p.id ?? p.title}`, (
                      <span className="kol-dash-wall-proj">
                        <span>{p.title}</span>
                        <span className="kol-dash-wall-small kol-dash-wall-num">{p.done} of {p.all}</span>
                        <s aria-hidden="true"><u style={{ width: `${(Math.min(p.done, p.all) / Math.max(1, p.all)) * 100}%` }} /></s>
                      </span>
                    ), { 'aria-label': `${p.title}, ${p.done} of ${p.all}` })}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>

      {(pages.length > 0 || status?.label) && (
        <nav className="kol-dash-wall-nav" aria-label="Dashboard pages">
          {status?.label && <span className="kol-dash-wall-status">{status.label}</span>}
          {pages.map((p, i) => <Button key={p.value} variant="outline" onClick={() => onPage?.(p.value)}>{`${p.label} (${i + 1})`}</Button>)}
        </nav>
      )}
      {lastUndo && (
        <div className="kol-dash-wall-undo">
          <Toast message={`Removed ${titleOf(lastUndo.kind, lastUndo.item)}`} action="Undo" onAction={undo} />
        </div>
      )}
      <p className="sr-only" role="status" aria-live="polite">{said}</p>
      {edit && (
        <WindowWallItem kind={edit.kind} item={edit.item} isNew={edit.isNew} onSave={save} container={wallOn ? ref.current : undefined}
          onDelete={() => remove(edit.key)} onClose={() => { const k = edit.key; setEdit(null); if (k) focusKey(k) }} />
      )}
    </div>
  )
}
