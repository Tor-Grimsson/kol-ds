import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
/* taxonomy-ok: organism — nests Button (atom) + VectorLoader (atom) + Tooltip (utility). Moved
 * from kol-shell 2026-10-22 (the one nav rail, user: "lets go for your recommendation"): the
 * app rail and the site rail are one component, and a site must not install the app shell
 * for its sidebar — the PageHeader precedent. kol-shell re-exports it. */
import Button from '../atoms/Button.jsx'
import useScrollFade from '../hooks/useScrollFade.js'
import { Tooltip } from '../utilities/Popover.jsx'
import { GRAB } from '../utilities/motion.js'
import useGrabEdge from '../hooks/useGrabEdge.js'
import { IconLoader } from '@kolkrabbi/kol-icons'
import VectorLoader from '../atoms/VectorLoader.jsx'
import { useRailSlot } from '../hooks/railSlot.jsx'
import { RAIL_ROW } from '../hooks/railRow.js'
import NavRailSite from './NavRailSite.jsx'

/**
 * NavRail — the flat rail. ONE fixed column, every child a direct child of it
 * (RailFlatGrabOpen, kol-mirror 2026-08-28 — user, on the monitor rail he
 * measured it against: "the div structure is super simple ok … it's 1 div
 * parent and everything is just in that container", and on the SideNav-backed
 * rail that had replaced it: it was "impossible" to get this shape out of it).
 *
 * This REVERSES RailSideNavPixelParity (0.13.0), which made the rail a collapsed
 * kol-framework `SideNav`. That ticket's pixel argument is settled the other way:
 * the rail does not share pixels with the brand sidebar because it never becomes
 * one. `RailLogomarkAtTop` stands — the mark is at the top in both states.
 *
 * THE GRAB OPENS IT (user: "when you grab it should not move the icons one
 * pixel, only reveal the title, and a chevron to see sub categories" · "when it
 * opens it should push the main content inside"). Closed, every row is the rail
 * minus its gutter — the 32px step alone shows and the label and chevron exist
 * but are clipped by the row's own width. Open, the clip reveals them. Nothing
 * in the icon column moves between the two states, and the content column
 * follows because AppShell offsets by the same live variable.
 *
 * ONE WIDTH VARIABLE: `--kol-shell-rail-width` on `:root` — this rail is that
 * wide and AppShell's content is offset by it, written per pointermove during a
 * drag and tweened on release, so the page is pushed live through both. A drag
 * writes the DOM, not React state: a pointermove per frame is not a render.
 *
 * The pill is kol-r2b2's, verbatim (user: "make it like it is in kol-r2b2, it
 * has animation and gsap") — `.kol-rail-grab` in kol-theme's kol-animation.css,
 * its pointer numbers in kol-component's `utilities/motion` (`GRAB`).
 *
 * TWO LEVELS (RailTwoLevelSections, kol-fxr 2026-08-28 — user: "the NAV has 20px
 * icons in 32px containers, maybe level below has 12px icons in 20px container
 * aligned to right? … you expand you see that they have main 56 items each, which
 * you won't be aware of until you actually open labs, which should not happen
 * automatically"). An item with `sub` is a SECTION: the same L1 row, plus a caret.
 * Its rows are L2 — a 12px glyph in a 20px box, indented so its glyph column sits
 * to the RIGHT of L1's (glyph x 14 → 30), resting a step quieter at `oq-64` and
 * going `oq-96` when it is the route. fxr's labs chrome is ~44 rows across four
 * method sections; on one level they flatten into an icon column built for five
 * destinations and the section names have nowhere to render at all.
 *
 * L2 is NOT a `Button`: the icon-button ladder is 22/24/32/40 (2026-09-03) and this
 * step is 20 — there is nothing below sm, and adding one is a change to that
 * ladder's law, which is the user's call and not this ticket's. The row is
 * written directly and keys `aria-current`, so kol-theme's
 * `.kol-shell-rail .kol-btn-nav` active rules still reach it. A sub row with no
 * `icon` renders label-only, as it did before this level existed.
 *
 * NOTHING AUTO-EXPANDS. An L2 row is behind BOTH the rail's clipped width and its
 * section's own disclosure, and `open` starts `false` with no prop to get it
 * wrong — arriving on a route reveals nothing, by construction rather than by a
 * flag a consumer has to remember.
 *
 * THE PRESETS (user 2026-10-24: *"the rail, do you make a preset for this? like catalog has preset?"*) — three rails, one
 * name each, in `RAIL_PRESETS` below: `app` is the studio rail (this file's AppRail: the 48px rail that grabs open,
 * sections ENTER and EXPAND, the pill on the phone, Media · Sign in · Settings at the foot); `site` is the brand rail
 * (NavRailSite — brand.kolkrabbi.io); `workshop` is the workshop rail (kol-workshop's ShellRail, registered through
 * `registerRailPreset` since kol-component cannot import kol-workshop). AppShell passes the preset and reads its phone
 * shape; an app passes nothing else about the rail.
 *
 * THE WORDS (user 2026-10-24): a section ENTERS (its rows replace the list under a Back row) and EXITS (Back); a section
 * EXPANDS (its rows open under it in place) and COLLAPSES. No other words, in code or docs.
 *
 * @param {'app'|'site'|'workshop'} preset  which rail (default `app`); `variant="site"` is the old spelling of `preset="site"`
 * @param {'top'} variant  `top` — the horizontal top rail (TopRail): logomark · items · `actions` (the right slot)
 * @param {Array}  items        `{ icon, path, label, sub?: [{ icon?, path, label }] }`
 *   a section (`sub`) with `to` is a FOLDER NOTE: its icon and label open `to`, its chevron expands or enters
 * @param {Array}  bottomItems  pinned below the rule (Settings)
 * @param {Object} logomark     `{ svgUrl, title }` — the mark, and the app name beside it when open
 * @param {string} currentPath  active match: '/' exact, else prefix → aria-current="page"
 * @param {Function} onNavigate `(path) => void` — every click, the mark included
 * @param {boolean} drawer  off-canvas mode: no grab, no drag, no token writes, rows always
 *   labelled, and the rail sizes itself from `--kol-shell-drawer-width` (default 240px).
 *   AppShell sets this from `touch="drawer"` — see ShellRailNoDrawerOnMobile, 2026-08-31.
 * Under a `RailSlotProvider` the opened width also carries a CONSUMER SLOT below the rows
 * (NavRailConsumerSlot, kol-monitor 2026-10-15) — content that is not a row list (monitor's module
 * catalog: rows that insert, not paths). Always mounted so portalled content keeps its state across
 * open/close; zero tall and clipped while closed. No provider → no slot, the render unchanged.
 *
 * @param {boolean} [fade=true]  the list fades out at its foot — the workshop rail's fade
 *   (2026-10-01), here too on the user's word (2026-10-02). The rows sit in their own scroll
 *   region between the mark and the pinned bottom rows, so a list longer than the window scrolls
 *   and runs out under the fade instead of being cut by the edge. `false` draws the list plain.
 * @param {{ current: Function }} [toggleRef]  the app and site rails fill it with their expand ↔ collapse toggle — the
 *   frame's `\` key (useRailKeys, 2026-11-04) presses it. The app rail's also carries `open` and `snap(open)`, so AppShell
 *   can bring it back from a hide as it was
 */
const RAIL_W = '--kol-shell-rail-width'
const CLOSED = 48

const openWidth = () => {
  const v = getComputedStyle(document.documentElement).getPropertyValue('--kol-shell-rail-open').trim()
  const px = parseFloat(v)
  return Number.isFinite(px) ? (v.endsWith('rem') ? px * 16 : px) : 264
}

const RAIL_MAX = 560
const RAIL_LABELS = 160
function useRailDrag(railRef, grabRef, onSnap, snapRef, enabled = true) {
  useEffect(() => {
    const strip = grabRef.current, rail = railRef.current, root = document.documentElement
    if (!enabled) return undefined
    if (!strip || !rail) return undefined
    const pos = (e) => e.clientX
    const size = () => rail.offsetWidth
    gsap.set(root, { [RAIL_W]: `${CLOSED}px` })
    let drag = null
    let labelled = false
    const report = (w) => { const on = w >= RAIL_LABELS; if (on !== labelled) { labelled = on; onSnap(on) } }
    const snapTo = (w) => {
      gsap.to(root, { [RAIL_W]: `${w}px`, ...GRAB.snap, overwrite: 'auto' })
      labelled = w >= RAIL_LABELS
      onSnap(labelled)
    }
    if (snapRef) snapRef.current = (open = true) => snapTo(open === false ? CLOSED : openWidth())
    const onDown = (e) => {
      strip.setPointerCapture(e.pointerId)
      gsap.killTweensOf(root)
      drag = { p: pos(e), w: size(), moved: false }
      strip.classList.add('is-dragging')
    }
    const onMove = (e) => {
      if (!drag) return
      const d = pos(e) - drag.p
      if (Math.abs(d) > GRAB.slop) drag.moved = true
      if (!drag.moved) return
      const w = Math.min(Math.max(drag.w + d, CLOSED), RAIL_MAX)
      root.style.setProperty(RAIL_W, `${w}px`)
      report(w)
    }
    const onUp = () => {
      if (!drag) return
      if (!drag.moved) snapTo(drag.w > CLOSED ? CLOSED : openWidth())
      drag = null
      strip.classList.remove('is-dragging')
    }
    strip.addEventListener('pointerdown', onDown)
    strip.addEventListener('pointermove', onMove)
    strip.addEventListener('pointerup', onUp)
    strip.addEventListener('pointercancel', onUp)
    return () => {
      strip.removeEventListener('pointerdown', onDown)
      strip.removeEventListener('pointermove', onMove)
      strip.removeEventListener('pointerup', onUp)
      strip.removeEventListener('pointercancel', onUp)
    }
  }, [railRef, grabRef, onSnap, snapRef])
}

function RailItem({ icon, path, to, label, sub, currentPath, onNavigate, iconComponent, railOpen, onOpenRail, onEnter, depth = 0 }) {
  const [open, setOpen] = useState(false)
  const isSection = sub?.length > 0
  const press = () => {
    if (isSection && to) { onNavigate?.(to); return }
    if (isSection && onEnter) { if (!railOpen) onOpenRail?.(); onEnter(); return }
    if (isSection) { if (!railOpen) onOpenRail?.(); setOpen((v) => !railOpen || !v); return }
    onNavigate?.(path)
  }
  const target = to ?? path
  const active = target === '/' ? currentPath === '/' : currentPath.startsWith(target)
  return (
    <>
      <div className="flex items-center gap-3 w-full overflow-hidden shrink-0" style={depth ? { paddingLeft: depth * 38 } : undefined}>
        <Tooltip label={label} placement="right" triggerClassName="inline-flex shrink-0">
        <Button
          iconOnly={icon}
          iconSize={RAIL_ROW.glyph}
          iconComponent={iconComponent}
          variant="nav"
          size={depth ? 'sm' : 'md'}
          className="shrink-0"
          aria-current={active ? 'page' : undefined}
          style={{ color: 'var(--kol-oq-96)' }}
          onClick={press}
          aria-label={label}
        />
        </Tooltip>
        <span
          className={`${RAIL_ROW.label} text-oq-96 flex-1 min-w-0 truncate cursor-pointer @max-[144px]/rail:hidden`}
          onClick={press}
        >
          {label}
        </span>
        {sub?.length > 0 && (
          <Tooltip label={label} placement="right" triggerClassName="inline-flex shrink-0 @max-[144px]/rail:hidden">
          <Button
            iconOnly={onEnter ? 'chevron-right' : open ? 'chevron-down' : 'chevron-right'}
            iconSize={16}
            iconComponent={iconComponent}
            variant="nav"
            size="md"
            className="shrink-0"
            style={{ color: 'var(--kol-oq-96)' }}
            aria-expanded={onEnter ? undefined : open}
            onClick={onEnter ? () => { if (!railOpen) onOpenRail?.(); onEnter() } : () => setOpen((v) => !v)}
            aria-label={`${label} sub categories`}
          />
          </Tooltip>
        )}
      </div>
      {railOpen && open && !onEnter && (
        <div className="kol-rail-group flex w-full flex-col items-start gap-1">
          {sub.map((s) => (
            <RailItem key={s.path} {...s} depth={depth + 1} currentPath={currentPath} onNavigate={onNavigate} iconComponent={iconComponent} railOpen={railOpen} onOpenRail={onOpenRail} />
          ))}
        </div>
      )}
    </>
  )
}

export const RAIL_PRESETS = {
  app: { sections: 'enter', phone: 'pill', foot: ['media', 'signIn', 'settings'] },
  site: { component: NavRailSite },
  workshop: { component: null },
}
export function registerRailPreset(name, Component) { RAIL_PRESETS[name] = { ...(RAIL_PRESETS[name] ?? {}), component: Component } }

export default function NavRail({ variant, preset, ...props }) {
  if (variant === 'top') return <TopRail {...props} />
  const name = preset ?? (variant === 'site' ? 'site' : 'app')
  if (name === 'app') return <AppRail {...props} sections={props.sections ?? RAIL_PRESETS.app.sections} />
  const Named = RAIL_PRESETS[name]?.component
  if (!Named) { if (import.meta.env?.DEV) console.warn(`NavRail: no rail registered as preset "${name}"`); return null }
  return <Named {...props} />
}

function TopRail({ items = [], logomark, currentPath = '', onNavigate, iconComponent, actions, hidden = false, className = '' }) {
  if (hidden) return null
  return (
    <header className={`kol-shell-rail kol-shell-rail--top bg-surface-primary sticky top-0 flex h-12 w-full items-center gap-6 px-4 border-b border-ui-line ${className}`.trim()}>
      {logomark && (
        <div onClick={() => onNavigate?.('/')} className="text-oq-96 cursor-pointer flex items-center gap-3 shrink-0">
          {logomark.svgUrl && <VectorLoader src={logomark.svgUrl} size={20} />}
          <span className="kol-helper-12 uppercase">{logomark.title}</span>
        </div>
      )}
      <nav className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto">
        {items.map(({ icon, path, label }) => {
          const active = path === '/' ? currentPath === '/' : currentPath.startsWith(path)
          return (
            <div key={path} className="flex items-center gap-2 shrink-0 cursor-pointer" onClick={() => onNavigate?.(path)}>
              {icon && <Button iconOnly={icon} iconSize={RAIL_ROW.glyph} iconComponent={iconComponent} variant="nav" size="md" aria-current={active ? 'page' : undefined} aria-label={label} />}
              <span className={`${RAIL_ROW.label} text-oq-96`}>{label}</span>
            </div>
          )
        })}
      </nav>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </header>
  )
}

function AppRail({
  items = [],
  bottomItems = [],
  logomark,
  currentPath = '',
  onNavigate,
  iconComponent,
  hidden = false,
  drawer = false,
  fade = true,
  sections = 'expand',
  toggleRef,
}) {
  const railRef = useRef(null)
  const grabRef = useRef(null)
  const [railOpen, setRailOpen] = useState(false)
  const [entered, setEntered] = useState([])
  const snapOpenRef = useRef(null)
  const slotRef = useRef(null)
  const ctx = useRailSlot()
  const listRef = useRef(null)
  useScrollFade(listRef, fade)
  const setSlot = ctx?.setSlot
  const setCtxOpen = ctx?.setRailOpen
  const slotOpen = drawer || railOpen
  useEffect(() => { setSlot?.(slotRef.current); return () => setSlot?.(null) }, [setSlot, hidden])
  useEffect(() => { setCtxOpen?.(slotOpen) }, [setCtxOpen, slotOpen])
  useGrabEdge(grabRef)
  useRailDrag(railRef, grabRef, setRailOpen, snapOpenRef, !drawer)
  if (toggleRef) toggleRef.current = Object.assign(() => snapOpenRef.current?.(!railOpen), { open: railOpen, snap: (o) => snapOpenRef.current?.(o) })
  if (hidden) return null
  const enterMode = (sections === 'fold' ? 'expand' : sections) === 'enter'
  const enters = (item) => enterMode && !!item.sub?.some((s) => s.sub?.length > 0)
  const trail = []
  if (enterMode) for (const p of entered) { const next = (trail.at(-1)?.sub ?? items).find((i) => i.path === p); if (!next) break; trail.push(next) }
  const section = trail.at(-1) ?? null
  const row = (item) => (
    <RailItem key={item.path} {...item} currentPath={currentPath} onNavigate={onNavigate} iconComponent={iconComponent} railOpen={drawer || railOpen} onOpenRail={() => snapOpenRef.current?.()}
      onEnter={enters(item) ? () => setEntered([item.path]) : undefined} />
  )
  return (
    <div
      ref={railRef}
      className="@container/rail kol-shell-rail bg-surface-primary fixed inset-y-0 left-0 flex flex-col items-start pt-4 pb-4 px-2 gap-2 border-r border-ui-line"
      style={{ width: drawer ? 'var(--kol-shell-drawer-width, 240px)' : `var(${RAIL_W})` }}
    >
      {!drawer && (
        <button
          type="button"
          ref={grabRef}
          className="kol-rail-grab"
          aria-label={railOpen ? 'Collapse navigation' : 'Expand navigation'}
          aria-expanded={railOpen}
          onMouseDown={(e) => e.preventDefault()}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); snapOpenRef.current?.(!railOpen) } }}
        />
      )}
      {logomark && (
        <Tooltip label={logomark.title} placement="right" asChild>
        <div
          onClick={() => onNavigate?.('/')}
          className="text-oq-96 cursor-pointer flex items-center gap-3 w-full overflow-hidden shrink-0 pt-1 mb-4"
        >
          <span className="w-8 flex justify-center shrink-0"><VectorLoader src={logomark.svgUrl} size={20} /></span>
          <span className="kol-helper-12 uppercase flex-1 min-w-0 truncate @max-[144px]/rail:hidden">{logomark.title}</span>
        </div>
        </Tooltip>
      )}
      <div ref={listRef} style={ctx && slotOpen ? { flex: '0 1 auto' } : undefined} className={`kol-shell-rail-list flex min-h-0 w-full flex-1 flex-col items-start gap-2 overflow-y-auto overflow-x-hidden ${fade ? 'kol-shell-rail-list--fade kol-scroll-fade' : ''}`.trim()}>
        {section ? (
          <>
            <RailItem icon="arrow-left" path={section.path} label={section.label} currentPath="" onNavigate={() => setEntered(trail.slice(0, -1).map((t) => t.path))} iconComponent={iconComponent} railOpen={drawer || railOpen} />
            {section.sub.map((s) => <RailItem key={s.path} {...s} currentPath={currentPath} onNavigate={onNavigate} iconComponent={iconComponent} railOpen={drawer || railOpen}
              onEnter={enters(s) ? () => setEntered([...trail.map((t) => t.path), s.path]) : undefined} />)}
          </>
        ) : items.map(row)}
      </div>
      {ctx && (
        <div
          ref={slotRef}
          className="kol-shell-rail-slot w-full min-h-0 overflow-x-hidden"
          style={{ flex: slotOpen ? '1 1 auto' : '0 0 0px', overflowY: slotOpen ? 'auto' : 'hidden' }}
        />
      )}
      {bottomItems.length > 0 && <div className="self-stretch -mx-2 border-t border-ui-line" />}
      {bottomItems.map(row)}
    </div>
  )
}
