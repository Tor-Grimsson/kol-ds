import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import Button from '../atoms/Button.jsx'
import ModalShell from '../molecules/ModalShell.jsx'
import IconGlyph from '../utilities/IconGlyph.jsx'
import Rail from './Rail.jsx'

/**
 * The randomiser's full-screen cards (from kol-fxr's `randomiser/Screens.jsx`, plan-2026-12-08-ds-owns-the-ui 3.2):
 * EntryScreen, CategoryScreen, EffectScreen and SourceScreen, each a card on the dim, 480 wide (the theme's
 * `--kol-modal-w`), never wider than the window less 16 a side. Escape is the card's Back when it has one, else its
 * close, else `onLeave`. A card with `transport` pauses playback while it is up and resumes it if it was playing.
 * ON A PHONE (a touch device, or a window under 768, `useSheetFrame`): the card is a Rail along the bottom edge, as tall as
 * its rows (at most `cap`, then it scrolls), with a grabber; a swipe down on its head closes it, as a tap on the dim does.
 *
 * Shared props: `cap` (the bottom Rail's most height, a CSS length), `onSheet(height)` (the bottom Rail's measured
 * height, null when it goes), `transport` (`{ isPlaying(), pause(), play() }`), `onLeave` (Escape with nowhere to go back).
 */
const WIDTH = 'min(var(--kol-modal-w), calc(100vw - var(--kol-spacing-8)))'

/* a touch device, or a window under 768, takes the bottom rail */
const NARROW = '(max-width: 767px), (pointer: coarse)'
const subscribe = (cb) => { const mq = window.matchMedia(NARROW); mq.addEventListener('change', cb); return () => mq.removeEventListener('change', cb) }
export const useSheetFrame = () => useSyncExternalStore(subscribe, () => window.matchMedia(NARROW).matches, () => false)

/* a swipe down past this closes a bottom Rail; under it the Rail settles back */
const SWIPE_CLOSE = 80

/* a card pauses the transport while it is up */
function useSheetChrome(transport) {
  useEffect(() => {
    if (!transport) return undefined
    const wasPlaying = transport.isPlaying()
    transport.pause()
    return () => { if (wasPlaying) transport.play() }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
}

/* the head's swipe: it follows the finger down, and past SWIPE_CLOSE closes. The pointer is captured only once it moved,
   so a tap on the head's Back stays a click */
function useSwipeDown(onClose) {
  const [dy, setDy] = useState(0)
  const d = useRef({ y: null, id: null, moved: false })
  return [dy, {
    onPointerDown: (e) => { d.current = { y: e.clientY, id: e.pointerId, moved: false } },
    onPointerMove: (e) => {
      const s = d.current
      if (s.y === null || e.pointerId !== s.id) return
      const v = Math.max(0, e.clientY - s.y)
      if (!s.moved && v > 6) { s.moved = true; e.currentTarget.setPointerCapture?.(e.pointerId) }
      if (s.moved) setDy(v)
    },
    onPointerUp: (e) => {
      const s = d.current
      if (s.y === null) return
      const v = e.clientY - s.y
      d.current = { y: null, id: null, moved: false }
      setDy(0)
      if (s.moved && v >= SWIPE_CLOSE) onClose?.()
    },
    onPointerCancel: () => { d.current = { y: null, id: null, moved: false }; setDy(0) },
  }]
}

function ScreenCard({ title, onBack, onClose, onLeave, onSheet, cap, children }) {
  const phone = useSheetFrame()
  const esc = useRef(null); esc.current = onBack ?? onClose ?? onLeave
  useEffect(() => {
    /* the media picker or a menu over the card takes its own Escape */
    const onKey = (e) => { if (e.key === 'Escape' && document.querySelectorAll('[data-kolbox-overlay]').length <= 1) { e.preventDefault(); esc.current?.() } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  const [dy, swipe] = useSwipeDown(onClose)
  /* the host stands the stage on the Rail's height */
  const railRef = useRef(null)
  useEffect(() => {
    const el = railRef.current
    if (!phone || !el || !onSheet) return undefined
    const ro = new ResizeObserver(() => onSheet(`${Math.round(el.getBoundingClientRect().height)}px`))
    ro.observe(el)
    return () => { ro.disconnect(); onSheet(null) }
  }, [phone]) // eslint-disable-line react-hooks/exhaustive-deps
  if (phone) {
    const head = (
      <div className="touch-none" {...swipe} data-rail-head>
        <div className="flex h-6 items-center justify-center"><span className="h-1 w-9 rounded-full bg-(--kol-ui-line)" /></div>
        <div className="flex h-12 items-center gap-2 px-4">
          {onBack && <Button tone="ghost" iconLeft="arrow-left" className="-ml-3" onClick={onBack} data-back="">Back</Button>}
          {title && <span className="kol-ui-section truncate text-surface-on-primary">{title}</span>}
        </div>
      </div>
    )
    return createPortal(
      /* the sheet and its scrim end above a phone tab bar when one is on screen (`--kol-phone-nav-clear`, set by the theme while the bar is mounted), so the bar stays tappable */
      <div data-kolbox-overlay="modal" className="fixed inset-x-0 top-0 bottom-(--kol-phone-nav-clear,0px) z-50 flex flex-col justify-end bg-(--kol-fg-ab-24)" onClick={(e) => { if (e.target === e.currentTarget) onClose?.() }}>
        <div ref={railRef} className="flex min-h-0 flex-col" style={{ maxHeight: cap, ...(dy ? { transform: `translateY(${dy}px)` } : {}) }} data-randomiser-card="">
          <Rail mode="docked" side="bottom" aria-label={title ?? 'Randomiser'} header={head} className="w-full! min-h-0">
            <div className="flex flex-col gap-4 px-4 pb-[max(var(--kol-spacing-4),env(safe-area-inset-bottom))]">{children}</div>
          </Rail>
        </div>
      </div>,
      document.body,
    )
  }
  return createPortal(
    <div data-kolbox-overlay="modal" className="fixed inset-0 z-50 flex flex-col items-center overflow-y-auto bg-(--kol-fg-ab-24) p-4" onClick={(e) => { if (e.target === e.currentTarget) esc.current?.() }}>
      <ModalShell title={title} aria-label={title ?? 'Randomiser'} width={WIDTH} aria-modal="true" className="my-auto max-h-none! shrink-0" data-randomiser-card="">
        <div className="flex flex-col gap-4 px-4 pb-4">
          {children}
          {onBack && <ScreenRow icon="arrow-left" label="Back" tone="ghost" onClick={onBack} />}
        </div>
      </ModalShell>
    </div>,
    document.body,
  )
}

/* a row: the glyph and the label on the left; `leads` (it opens another list) adds the chevron at the right */
export const ScreenRow = ({ icon, label, tone = 'secondary', leads = false, onClick }) => (
  <Button tone={tone} className="w-full justify-start!" iconLeft={icon} onClick={onClick}>
    <span className="min-w-0 truncate">{label}</span>
    {leads && <IconGlyph name="chevron-right" className="ml-auto" />}
  </Button>
)
const Rows = ({ children }) => <div className="flex flex-col gap-2">{children}</div>

/** EntryScreen — the opening card: "Randomiser", Generate, Effects. */
export function EntryScreen({ onGenerate, onEffects, onDismiss, onLeave, onSheet, cap }) {
  return (
    <ScreenCard title="Randomiser" onClose={onDismiss} onLeave={onLeave} onSheet={onSheet} cap={cap}>
      <Rows>
        <ScreenRow icon="refresh" label="Generate" leads onClick={onGenerate} />
        <ScreenRow icon="filter" label="Effects" leads onClick={onEffects} />
      </Rows>
    </ScreenCard>
  )
}

/**
 * CategoryScreen — the generator list: `generators` (the host's entries, each `{ label }`), each drawn with `iconOf(entry)`
 * (else the square), then Generate (`onPick({ label: 'Generate', generate: true })`), then Insert image or video when
 * `onInsert` is given.
 */
export function CategoryScreen({ generators = [], iconOf, onPick, onInsert, onBack, onDismiss, onLeave, onSheet, cap, transport }) {
  useSheetChrome(transport)
  return (
    <ScreenCard title="Pick a generator" onBack={onBack} onClose={onDismiss ?? onBack} onLeave={onLeave} onSheet={onSheet} cap={cap}>
      <Rows>
        {generators.map((entry) => <ScreenRow key={entry.label} icon={iconOf?.(entry) ?? 'square'} label={entry.label} onClick={() => onPick?.(entry)} />)}
        <ScreenRow icon="gen-wave" label="Generate" onClick={() => onPick?.({ label: 'Generate', generate: true })} />
      </Rows>
      {onInsert && <ScreenRow icon="image" label="Insert image or video" tone="ghost" onClick={onInsert} />}
    </ScreenCard>
  )
}

/**
 * EffectScreen — Add effect: the `categories` (`[{ id, label, filters: [{ id, label }] }]`), then a category's effects;
 * Back unwinds one level, then closes. `onPick(effectId)`.
 */
export function EffectScreen({ categories = [], onPick, onBack, onLeave, cap, transport }) {
  const [catId, setCatId] = useState(null)
  useSheetChrome(transport)
  const category = categories.find((c) => c.id === catId) ?? null
  return (
    <ScreenCard title={category ? category.label : 'Pick an effect'} onBack={() => (category ? setCatId(null) : onBack?.())} onClose={onBack} onLeave={onLeave} cap={cap}>
      <Rows>
        {(category ? category.filters : categories).map((item) => (
          <ScreenRow key={item.id} icon={category ? 'filter' : undefined} leads={!category} label={item.label} onClick={() => (category ? onPick?.(item.id) : setCatId(item.id))} />
        ))}
      </Rows>
    </ScreenCard>
  )
}

/**
 * SourceScreen — Effects' first step, the media it works on: From library (`onLibrary`), Upload (`onFile(file)`, the
 * picked image or video), Camera (`onCamera()`, a promise; refused or missing, the browser's words show under the rows and
 * the step stays), then Back.
 */
export function SourceScreen({ onLibrary, onFile, onCamera, onBack, onLeave, cap, transport }) {
  const fileRef = useRef(null)
  const [camera, setCamera] = useState(null)
  useSheetChrome(transport)
  const camOn = () => {
    setCamera(null)
    const refused = (err) => setCamera(`Camera: ${err?.message || err?.name || 'not available'}`)
    try { Promise.resolve(onCamera?.()).catch(refused) } catch (err) { refused(err) }
  }
  const fileOn = (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (file) onFile?.(file)
  }
  return (
    <ScreenCard onBack={onBack} onClose={onBack} onLeave={onLeave} cap={cap}>
      <input ref={fileRef} type="file" accept="image/*,video/*" className="hidden" onChange={fileOn} />
      <Rows>
        <ScreenRow icon="image" label="From library" onClick={onLibrary} />
        <ScreenRow icon="upload" label="Upload" onClick={() => fileRef.current?.click()} />
        <ScreenRow icon="camera" label="Camera" onClick={camOn} />
      </Rows>
      {camera && <p role="alert" className="kol-ui-help text-oq-64" data-camera-refused>{camera}</p>}
    </ScreenCard>
  )
}
