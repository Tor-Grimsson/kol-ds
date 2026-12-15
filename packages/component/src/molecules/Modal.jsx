import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import ToggleCheckbox from '../atoms/ToggleCheckbox.jsx'
import Header from './Header.jsx'
import ModalShell from './ModalShell.jsx'
import { PanelShell, PopoverLayer } from '../utilities/Popover.jsx'
import { openLayer } from '../utilities/layerStack.js'

/**
 * Modal — promise-based prompt + confirm + alert dialogs.
 *
 *   const { prompt, confirm, alert } = useModal()
 *   const name    = await prompt('Name this frame:', 'Untitled')
 *   const proceed = await confirm('Discard unsaved changes?')
 *   const restore = await confirm('Restore your last canvas?',
 *                                 { okLabel: 'Restore', cancelLabel: 'New file' })
 *   await alert('Upload failed: quota exceeded')
 *
 * Both take an options object — `{ okLabel, cancelLabel }` (prompt: third
 * arg, after defaultValue) — so the buttons can SAY the outcome; defaults
 * stay OK / Cancel, existing callers untouched (ModalConfirmLabels,
 * 2026-08-12). Enter/Escape keep their meanings regardless of labels.
 *
 * PASSWORD (ModalPromptPassword, kol-atlas 2026-10-19): `prompt(title, '', { type: 'password' })`
 * masks the field (`autoComplete="current-password"`) for the family's sign-in prompts. The
 * native fallback cannot mask — mount a ModalProvider. `placeholder` sits in the same options.
 *
 * FORM (HubAccountRow, kol-fxr 2026-10-28 — sign-in asks Email AND Password): `form(title, fields, { okLabel, cancelLabel })`
 * draws one field per `{ id, placeholder, type?, autoComplete?, defaultValue? }` and resolves `{ [id]: value }` on submit,
 * `null` on cancel. The first field takes the focus; Enter in any field submits.
 *
 * THE PAGE HOLDS STILL UNDER THE KEYBOARD (PromptHoldsWithKeyboard, kol-fxr 2026-10-28 — user: *"does the UI have to move
 * upp to show keyboard?"*): every dialog sits in the VISUAL viewport (`visualViewport` resize/scroll), so on an iPhone it
 * rides above the keyboard; a field takes its focus without scrolling (`preventScroll`), and the document's scroll is put
 * back when the keyboard closes and when the dialog does.
 *
 * KEYBOARD: the dialog opens focused (prompt → its field, confirm/alert → OK), Tab cycles inside
 * it, and Enter on a focused button presses that button rather than submitting.
 *
 * Returned promise resolves to:
 *   - prompt  → string (value) on submit, `null` on cancel
 *   - confirm → boolean: `true` on confirm, `false` on cancel
 *   - confirm with `options` → `{ ok, values: { [id]: boolean } }` (below)
 *   - alert   → undefined, once dismissed. One button; `okLabel` names it.
 *     Added 2026-09-22 (media-pages-route-dialogs-through-usemodal) so an
 *     error report needs no native `alert()` beside DS prompts.
 *
 * TOGGLES (upload-dialog-optimise-and-keep-originals, kol-website 2026-10-09): `confirm` takes
 * `options: [{ id, label, hint?, defaultValue? }]`, drawn as `ToggleCheckbox` rows between the
 * title and the buttons, so one dialog asks a question and its settings:
 *
 *   const { ok, values } = await confirm('Web-optimise raster images?', {
 *     okLabel: 'Upload',
 *     options: [
 *       { id: 'optimise', label: 'Optimise', hint: '≤2560 px, ≤500 KB', defaultValue: true },
 *       { id: 'keepOriginals', label: 'Keep originals', hint: 'original/<name>', defaultValue: true },
 *     ],
 *   })
 *
 * `values` comes back on cancel too (the toggles as left), so a consumer can remember them either
 * way. Without `options`, confirm still resolves a plain boolean — existing callers untouched.
 *
 * Mounted once at the app root (BrandLayout). Renders into `document.body`
 * via portal, so it floats above any rail / scroll-context.
 *
 * CONTAINER (float-operational W2, 2026-11-04 — a specimen page shows the confirm open inside its box): `container`
 * (an Element) is the portal target instead of `<body>`; the scrim turns `absolute` and fills that element (give it
 * `position: relative` and a height), the visual-viewport fit is skipped, the focus does not scroll the page and the
 * keys (Tab, Enter, Esc) are heard inside the box only.
 * Unset, nothing changes.
 *
 *   const [box, setBox] = useState(null)
 *   <div ref={setBox} className="relative h-[420px]"><ModalProvider container={box}>…</ModalProvider></div>
 */

const ModalCtx = (globalThis[Symbol.for('@kolkrabbi/kol-component/ModalCtx')] ??= createContext(null))

export function ModalProvider({ children, variant, container }) { // eslint-disable-line no-unused-vars
  const [state, setState] = useState(null)

  const closeWith = useCallback((value) => {
    setState((s) => {
      if (s) s.resolve(value)
      return null
    })
  }, [])

  const prompt = useCallback((title, defaultValue = '', { okLabel, cancelLabel, type = 'text', placeholder, variant, header, icon, body } = {}) =>
    new Promise((resolve) => setState({ kind: 'prompt', title, defaultValue, okLabel, cancelLabel, type, placeholder, variant, header, icon, body, resolve })),
  [])

  const confirm = useCallback((title, { okLabel, cancelLabel, options, variant, header, icon, body, tone } = {}) =>
    new Promise((resolve) => setState({ kind: 'confirm', title, okLabel, cancelLabel, options: options?.length ? options : null, variant, header, icon, body, tone, resolve })),
  [])

  const alert = useCallback((title, { okLabel, variant, header, icon, body } = {}) =>
    new Promise((resolve) => setState({ kind: 'alert', title, okLabel, variant, header, icon, body, resolve })),
  [])

  const form = useCallback((title, fields = [], { okLabel, cancelLabel, variant, header, icon, body } = {}) =>
    new Promise((resolve) => setState({ kind: 'form', title, fields, okLabel, cancelLabel, variant, header, icon, body, resolve })),
  [])

  return (
    <ModalCtx.Provider value={{ prompt, confirm, alert, form }}>
      {children}
      {state && typeof document !== 'undefined' && createPortal(
        <ModalView state={state} closeWith={closeWith} contained={!!container} />,
        container ?? document.body,
      )}
    </ModalCtx.Provider>
  )
}

function ModalView({ state, closeWith, contained }) {
  const [val, setVal] = useState(state.defaultValue ?? '')
  const [values, setValues] = useState(() => Object.fromEntries((state.options ?? []).map((o) => [o.id, !!o.defaultValue])))
  const [fieldVals, setFieldVals] = useState(() => Object.fromEntries((state.fields ?? []).map((f) => [f.id, f.defaultValue ?? ''])))
  const inputRef = useRef(null)
  const dialogRef = useRef(null)
  const overlayRef = useRef(null)
  const typing = state.kind === 'prompt' || state.kind === 'form'
  const long = typeof state.title === 'string' && state.title.includes('\n')

  useEffect(() => {
    if (typeof window === 'undefined' || contained) return undefined
    const y0 = window.scrollY
    const vv = window.visualViewport
    const fit = () => {
      const el = overlayRef.current
      if (!vv || !el) return
      el.style.top = `${vv.offsetTop}px`
      el.style.left = `${vv.offsetLeft}px`
      el.style.width = `${vv.width}px`
      el.style.height = `${vv.height}px`
      if (vv.height >= window.innerHeight - 1 && window.scrollY !== y0) window.scrollTo(0, y0)
    }
    fit()
    vv?.addEventListener('resize', fit)
    vv?.addEventListener('scroll', fit)
    return () => {
      vv?.removeEventListener('resize', fit)
      vv?.removeEventListener('scroll', fit)
      if (window.scrollY !== y0) window.scrollTo(0, y0)
    }
  }, [])

  const answer = (ok) => (state.options ? { ok, values } : ok)
  const submit = () => closeWith(state.kind === 'prompt' ? val : state.kind === 'form' ? fieldVals : state.kind === 'alert' ? undefined : answer(true))
  const cancel = () => closeWith(typing ? null : state.kind === 'alert' ? undefined : answer(false))

  useEffect(() => {
    const back = document.activeElement
    const ring = back?.matches?.(':focus-visible')
    if (typing) { inputRef.current?.focus({ preventScroll: true }); if (state.kind === 'prompt') inputRef.current?.select?.() }
    else dialogRef.current?.querySelector('[data-modal-ok]')?.focus(contained ? { preventScroll: true } : undefined)
    return () => { if (ring) back?.focus?.({ preventScroll: true }) }
  }, [state.kind])

  const enterArmed = useRef(false)
  useEffect(() => {
    const onUp = (e) => { if (e.key === 'Enter' && enterArmed.current) { enterArmed.current = false; submit() } }
    const onKey = (e) => {
      if (e.key === 'Escape') cancel()
      if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') { e.preventDefault(); if (!e.repeat) enterArmed.current = true }
      if (e.key === 'Tab') {
        const els = [...(dialogRef.current?.querySelectorAll('button, input') ?? [])].filter((el) => !el.disabled)
        if (!els.length) return
        const i = els.indexOf(document.activeElement)
        const next = e.shiftKey ? (i <= 0 ? els.length - 1 : i - 1) : (i === els.length - 1 ? 0 : i + 1)
        e.preventDefault()
        els[next].focus()
      }
    }
    const on = contained ? overlayRef.current : window
    on?.addEventListener('keydown', onKey)
    on?.addEventListener('keyup', onUp)
    return () => { on?.removeEventListener('keydown', onKey); on?.removeEventListener('keyup', onUp) }
  }, [state.kind, val, values, fieldVals, closeWith]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      ref={overlayRef}
      onMouseDown={cancel}
      className="kol-popover-layer-dim"
      style={{
        position: contained ? 'absolute' : 'fixed', inset: 0, zIndex: 1000,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}
    >
      <PanelShell
        ref={dialogRef}
        role={typing ? 'dialog' : 'alertdialog'}
        aria-modal="true"
        aria-label={typeof state.title === 'string' ? state.title : undefined}
        title={long ? undefined : state.title}
        onClose={cancel}
        onMouseDown={(e) => e.stopPropagation()}
        style={{ width: 'var(--kol-modal-prompt-w)', minWidth: 320, maxWidth: contained ? '90%' : '90vw' }}
        footer={(
          <>
            {state.kind !== 'alert' && <Button tone="primary" size="sm" onClick={cancel}>{state.cancelLabel ?? 'Cancel'}</Button>}
            <Button tone="inverted" size="sm" onClick={submit} data-modal-ok>{state.okLabel ?? 'OK'}</Button>
          </>
        )}
      >
        {long && <p className="kol-panel-shell-title whitespace-pre-line px-4 pb-2">{state.title}</p>}
        {state.body && <p className="kol-panel-shell-body whitespace-pre-line px-4 pb-4" data-modal-confirm>{state.body}</p>}
        {state.kind === 'prompt' && (
          <div className="px-4 pb-4" data-modal-prompt>
            <Input
              size="sm"
              text
              ref={inputRef}
              type={state.type}
              autoComplete={state.type === 'password' ? 'current-password' : undefined}
              aria-label={typeof state.title === 'string' ? state.title : undefined}
              placeholder={state.placeholder}
              value={val}
              onChange={(e) => setVal(e.target.value)}
            />
          </div>
        )}
        {state.kind === 'form' && (
          <div className="flex flex-col gap-2 px-4 pb-4" data-modal-prompt>
            {state.fields.map((f, i) => (
              <Input
                key={f.id}
                size="sm"
                text
                ref={i === 0 ? inputRef : undefined}
                type={f.type ?? 'text'}
                autoComplete={f.autoComplete}
                placeholder={f.placeholder}
                aria-label={f.placeholder ?? f.id}
                value={fieldVals[f.id]}
                onChange={(e) => setFieldVals((v) => ({ ...v, [f.id]: e.target.value }))}
              />
            ))}
          </div>
        )}
        {state.options && (
          <div className="flex flex-col gap-3 px-4 pb-4">
            {state.options.map((o) => (
              <ToggleCheckbox
                key={o.id}
                label={o.label}
                hint={o.hint}
                checked={values[o.id]}
                onChange={(next) => setValues((v) => ({ ...v, [o.id]: next }))}
              />
            ))}
          </div>
        )}
      </PanelShell>
    </div>
  )
}

let warnedNoProvider = false

export function useModal() {
  const ctx = useContext(ModalCtx)
  if (ctx) return ctx
  if (!warnedNoProvider && typeof console !== 'undefined') {
    warnedNoProvider = true
    console.warn('[kol] useModal(): no <ModalProvider> mounted — falling back to native window.prompt/confirm/alert. Custom labels are ignored on the fallback.')
  }
  return {
    prompt:  async (title, def = '') => {
      if (typeof window === 'undefined') return null
      const v = window.prompt(title, def)
      return v
    },
    confirm: async (title, { options } = {}) => {
      const ok = typeof window !== 'undefined' && window.confirm(title)
      return options?.length ? { ok, values: Object.fromEntries(options.map((o) => [o.id, !!o.defaultValue])) } : ok
    },
    alert: async (title) => {
      if (typeof window !== 'undefined') window.alert(title)
    },
  }
}

/**
 * ModalDialog (was `Dialog`, renamed 2026-11-12; `Dialog` stays a deprecated alias) — Modal's shell holding any content (MetricDashboardUpstream, kol-website 2026-10-31 — metric's filter and
 * segment dialogs). ONE WINDOW (plan-2026-11-29-one-set-fold 1.3): kolbox's Modal for everyone — `PanelShell` centred
 * in `PopoverLayer` on the theme's dim: its header holds the `title` and the close, then `children`, then `footer` (a
 * row of buttons). `width` any CSS length or a number of px (unset: the theme's `--kol-modal-w`). The stacking is the
 * theme's (`--kol-modal-z`, 150 by default so KOL's portalled floats, z 300+, open ABOVE it — a Dropdown or Combobox
 * inside a dialog has to show its list; a native `<dialog>` cannot). Escape (the last layer's, left to an open float
 * first) and a click on the dim close it. Focus moves into the dialog on open and back to whatever held it on close. The
 * shell's `title`, `leading`, `actions`, `footer` and `aria-label` pass through; `className` reaches the dialog.
 *
 *   <ModalDialog open={open} onClose={() => setOpen(false)} title="Filter by page" width={560}>…</ModalDialog>
 *
 * `blocking` (default true) keeps the dim: a blocking task dims the scene, a utility window does not —
 * `blocking={false}`: no dim, a press, scroll or pinch outside reaches what is under it and never closes it.
 * @param {'settings'} [variant]  `settings` is the generator's settings window, below. `lift`, `bordered`, `kolbox` and
 *   `folio` are accepted and do nothing (2026-11-29): the look is the theme's; the folio dialog and its own dim went to
 *   `_tmp/2026-11-29-one-set-fold/`.
 * @param {boolean}  [blocking=true]
 * @param {Element}  [container]  the portal target instead of `<body>` (float-operational W2, 2026-11-04): the layer turns
 *   `absolute` and fills it — a specimen box (`position: relative`, a height) shows the window open in place. Unset, unchanged.
 */
const SPOTS = new Map()
const NO_DRAG = 'button, input, select, textarea, a, [role="button"], [role="combobox"], [role="tab"], [role="switch"], [contenteditable="true"], [data-no-drag]'
const KEEP = 160
function useMovable(key, ref, place) {
  const [at, setAt] = useState(() => (key ? SPOTS.get(key) ?? null : null))
  const [placed, setPlaced] = useState(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!place || at || !el) return
    const m = 8
    const x = place.x ?? place.right - el.offsetWidth
    setPlaced({ x: Math.max(m, Math.min(x, window.innerWidth - el.offsetWidth - m)), y: Math.max(m, Math.min(place.y, window.innerHeight - el.offsetHeight - m)) })
  }, [place?.x, place?.right, place?.y]) // eslint-disable-line react-hooks/exhaustive-deps
  const moved = useRef(false)
  const fit = (x, y, w) => {
    const hh = ref.current?.firstElementChild?.offsetHeight ?? 0
    return { x: Math.max(0, Math.min(x, window.innerWidth - KEEP)), y: Math.max(0, Math.min(y, window.innerHeight - hh)) }
  }
  useEffect(() => { if (key && at) SPOTS.set(key, at) }, [key, at])
  useEffect(() => {
    if (!key) return undefined
    const onResize = () => setAt((a) => { const el = ref.current; return a && el ? fit(a.x, a.y, el.offsetWidth) : a })
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [key]) // eslint-disable-line react-hooks/exhaustive-deps
  const onPointerDown = (e) => {
    const el = ref.current, head = el?.firstElementChild
    if (!key || e.button !== 0 || !head?.contains(e.target) || e.target.closest(NO_DRAG)) return
    e.preventDefault()
    const r = el.getBoundingClientRect(), sx = e.clientX, sy = e.clientY
    const move = (ev) => {
      const p = fit(r.left + ev.clientX - sx, r.top + ev.clientY - sy, r.width)
      if (p.x !== r.left || p.y !== r.top) moved.current = true
      setAt(p)
    }
    const up = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
      setTimeout(() => { moved.current = false })
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
  }
  const spot = at ?? placed
  return {
    style: spot ? { position: 'fixed', left: spot.x, top: spot.y, margin: 0 } : null,
    onPointerDown: key ? onPointerDown : undefined,
    handle: key ? '[&>header]:cursor-grab [&>header]:active:cursor-grabbing' : '',
    dragged: () => moved.current,
    moveTo: setAt,
    held: moved,
  }
}

const EDGES = { n: 'top-0 inset-x-2 h-1.5 cursor-ns-resize', s: 'bottom-0 inset-x-2 h-1.5 cursor-ns-resize', e: 'right-0 inset-y-2 w-1.5 cursor-ew-resize', w: 'left-0 inset-y-2 w-1.5 cursor-ew-resize',
  nw: 'top-0 left-0 size-4 cursor-nwse-resize', se: 'bottom-0 right-0 size-4 cursor-nwse-resize', ne: 'top-0 right-0 size-4 cursor-nesw-resize', sw: 'bottom-0 left-0 size-4 cursor-nesw-resize' }
function useResizable(on, ref, moveTo, held) {
  const [size, setSize] = useState(null)
  if (!on) return { size: null, edges: null }
  const grab = (dir) => (e) => {
    if (e.button !== 0) return
    e.preventDefault(); e.stopPropagation()
    const r = ref.current.getBoundingClientRect(), sx = e.clientX, sy = e.clientY
    const move = (ev) => {
      const dx = ev.clientX - sx, dy = ev.clientY - sy
      let { left, top, width, height } = r
      if (dir.includes('e')) width = Math.min(Math.max(480, r.width + dx), window.innerWidth - r.left)
      if (dir.includes('s')) height = Math.min(Math.max(320, r.height + dy), window.innerHeight - r.top)
      if (dir.includes('w')) { width = Math.max(480, r.width - Math.max(dx, -r.left)); left = r.right - width }
      if (dir.includes('n')) { height = Math.max(320, r.height - Math.max(dy, -r.top)); top = r.bottom - height }
      held.current = true
      moveTo({ x: left, y: top })
      setSize({ width, height })
    }
    const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); setTimeout(() => { held.current = false }) }
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up)
  }
  return { size, edges: Object.entries(EDGES).map(([dir, cls]) => <div key={dir} aria-hidden className={`absolute z-10 ${cls}`} onPointerDown={grab(dir)} />) }
}

function ModalWindow({ open, onClose, width = 'var(--kol-modal-w)', className = '', variant, movable, resizable, blocking = true, place, container, ...shell }) { // eslint-disable-line no-unused-vars
  const ref = useRef(null)
  const mv = useMovable(container ? undefined : movable, ref, place)
  const rs = useResizable(resizable && !container, ref, mv.moveTo, mv.held)
  useEffect(() => {
    if (!open) return
    const back = document.activeElement
    const ring = back?.matches?.(':focus-visible')
    ref.current?.focus({ preventScroll: true })
    return () => { if (ring) back?.focus?.({ preventScroll: true }) }
  }, [open])
  const close = () => { if (!mv.dragged()) onClose?.() }
  return (
    <PopoverLayer open={open} onClose={close} placement="center" kind="modal" blocking={blocking} container={container}>
      <PanelShell ref={ref} tabIndex={-1} aria-modal={blocking ? 'true' : undefined} onClose={onClose} width={width} className={`outline-none ${mv.handle} ${className}`}
        {...shell} edges={rs.edges} style={{ width, ...mv.style, ...rs.size }} onPointerDown={mv.onPointerDown} />
    </PopoverLayer>
  )
}

export function ModalDialog(props) {
  if (props.variant === 'settings') return <ModalDialogSettings {...props} />
  return <ModalWindow {...props} />
}

function ModalDialogSettings({ open, onClose, title, width, blocking = true, container, kind, headerEnd, sections, section, onSection, aside, footer, height = 656, movable, sectionsLabel = 'Settings', children }) {
  const shellRef = useRef(null)
  const mv = useMovable(container ? undefined : movable, shellRef)
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => { if (e.key === 'Escape' && !document.querySelector('.kol-popover-float, [data-state="open"].kol-dd-trigger')) onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])
  const layerRef = useRef(null)
  useEffect(() => (open && layerRef.current ? openLayer(layerRef.current) : undefined), [open])
  if (!open || typeof document === 'undefined') return null
  const within = container ? '100%' : '100vw'
  const withinH = container ? '100%' : '100dvh'
  return createPortal(
    <div ref={layerRef} onMouseDown={blocking ? onClose : undefined} className={blocking ? 'kol-overlay-scrim' : 'pointer-events-none'}
      style={{ position: container ? 'absolute' : 'fixed', inset: 0, zIndex: 150, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <ModalShell ref={shellRef} variant="settings" role="dialog" aria-modal={blocking ? 'true' : undefined} aria-label={title} data-dialog onMouseDown={(e) => e.stopPropagation()}
        onPointerDown={mv.onPointerDown}
        className={`kol-settings-window pointer-events-auto overflow-hidden ${mv.handle}`.trim()}
        style={{ width: `min(${width ?? 880}px, calc(${within} - 32px))`, height: `min(${height}px, calc(${withinH} - 32px))`, ...mv.style }}
        header={<Header variant="settings" title={title} kind={kind} end={headerEnd} onClose={onClose} />}
        footer={footer && <footer className="flex items-center gap-3 h-[60px] shrink-0 px-6 border-t border-ui-line">{footer}</footer>}>
        <div className="flex flex-1 min-h-0">
          {sections?.length > 0 && (
            <nav aria-label={sectionsLabel} className="w-[156px] shrink-0 overflow-y-auto bg-surface-primary border-r border-ui-line px-2 pt-[21px] pb-4">
              <p className="pl-[10px] pb-[14px] text-[9px] font-medium leading-[11px] uppercase text-oq-64">{sectionsLabel}</p>
              <div role="tablist" aria-orientation="vertical" className="flex flex-col gap-1.5"
                onKeyDown={(e) => {
                  const dir = { ArrowDown: 1, ArrowUp: -1 }[e.key]
                  if (!dir) return
                  e.preventDefault()
                  const at = sections.findIndex((s) => s.key === section)
                  const next = sections[(at + dir + sections.length) % sections.length]
                  onSection?.(next.key)
                  e.currentTarget.querySelector(`[data-section="${next.key}"]`)?.focus()
                }}>
                {sections.map((s) => {
                  const lit = s.key === section
                  return (
                    <button key={s.key} type="button" role="tab" aria-selected={lit} data-section={s.key} tabIndex={lit ? 0 : -1}
                      onClick={() => onSection?.(s.key)}
                      className={`relative h-[45px] shrink-0 flex flex-col items-start justify-center gap-[5px] px-3 rounded-md text-left focus-visible:outline-none focus-visible:shadow-[var(--kol-app-focus)] ${lit ? 'bg-ui-field-strong' : 'hover:bg-ui-field'}`}>
                      {lit && <span aria-hidden="true" className="absolute left-0 top-[13px] h-[18px] w-0.5 rounded-[var(--kol-radius-full)] bg-fg-96" />}
                      <span className={`text-[11px] leading-[13px] text-scream ${lit ? 'font-medium' : ''}`}>{s.label}</span>
                      {s.state != null && <span className="text-[10px] leading-[12px] text-oq-64">{s.state}</span>}
                    </button>
                  )
                })}
              </div>
            </nav>
          )}
          <div className="flex-1 min-w-0 overflow-y-auto pl-6 pr-5 pt-6 pb-6">{children}</div>
          {aside && <aside className="w-[248px] shrink-0 mr-6 pt-6 pb-6 overflow-y-auto">{aside}</aside>}
        </div>
      </ModalShell>
    </div>,
    container ?? document.body,
  )
}
