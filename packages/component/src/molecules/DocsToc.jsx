import { useCallback, useEffect, useRef } from 'react'
import useScrollSpy from '../hooks/useScrollSpy.js'

/**
 * DocsToc — A page's table of contents. on-page table of contents for long docs pages: a flat list of
 * anchor links that highlights the heading currently in view. The scroll
 * spy is useScrollSpy (IntersectionObserver + edge lock); this component
 * only renders the nav and maps the active id onto the links.
 *
 * A matching in-page element must exist for every `toc` id — the spy
 * observes `document.getElementById(id)`. Clicking a link sets the browser
 * hash natively; `onNavigate` lets the consumer hook the click (prevent
 * default, smooth-scroll, close a mobile drawer). Labels render verbatim —
 * casing is authored at the call site.
 *
 * TWO RENDERS, ONE CONTRACT (`variant`, 2026-09-03 — `docstoc-rail-variant`,
 * kol-client-olina, which built and ran it before filing):
 *
 * - **`list`** (default) — the docs-sidebar column. No existing call moves.
 * - **`rail`** — a fisheye rail pinned to a page edge (Bederson, *Fisheye
 *   Menus*, UIST 2000). One hairline per heading with its label beside it,
 *   magnified under the pointer on a gaussian curve, with inert graduations
 *   between the headings. It reads as a ruler and behaves as a dial.
 *
 * WHY THE RAIL IS NOT A STYLESHEET OVER THE LIST — three behaviours a CSS file
 * over the flat render cannot express:
 *
 * 1. **The curve.** Each row's magnitude is `exp(-((focus − centre)/falloff)²)`,
 *    written to the row as `--m`; every visual derives from it in CSS (scale,
 *    opacity, rule width), so JS sets ONE number per row and the cascade does
 *    the rest. Gaussian, not linear: linear leaves the pointer a visible cone
 *    edge, this has none.
 * 2. **The lens SNAPS.** It never rests between two marks — it locks to the
 *    nearest graduation and holds across that mark's whole band, so travelling
 *    the rail is a run of countable clicks rather than a smear that settles
 *    nowhere. The filer's test, verbatim: *"think about a lock picking thief,
 *    he counts the ticks right"*. Snapping to the labelled rows alone was tried
 *    and rejected — seven coarse stops, and it throws the ruler away. **The
 *    graduations are the clicks; the labels are where the numbers happen to be
 *    printed.**
 * 3. **The graduations.** `minors` inert ticks between each pair of headings,
 *    carrying the same `--m` — which is what makes the movement read as a lens
 *    rather than rows blinking, and gives the rail a scale that seven bare
 *    strokes have none of. They are `aria-hidden`, not links, no tab stop: a
 *    screen reader wants the headings, not the seventy-seven marks.
 *
 * TWO THINGS THAT BIT THE FILER, kept here so they do not bite twice.
 * `transform` does nothing on a non-replaced INLINE element — the label is a
 * `<span>` and its scale was silently ignored until `display:inline-block`
 * (which is why `.kol-toc-label` sets it in the theme). And transitions are OFF
 * while the pointer drives: the rail carries `data-live` on pointer-enter and
 * the CSS drops every transition under it, because a 120ms ease on top of a
 * continuous input lags the cursor and reads as sluggish. They come back on
 * leave so the wave settles instead of snapping.
 *
 * Row centres are measured on ENTER and on resize, never per pointer-move, and
 * `--m` is written inside one rAF straight to the DOM. Reading geometry in a
 * move handler is what makes this pattern jank; so is re-rendering React seven
 * times a frame to animate seven numbers.
 *
 * SECTIONED RAIL (`children`, DocsTocRailChildren, kol-atlas 2026-10-30 — the
 * type-scale page wanted each section's ticks to BE its styles). An entry may
 * carry `children: [{ id, label }]`; under it the gap is one tick per child
 * instead of `minors` inert graduations, so the rail's height follows the
 * content. A child tick is today's graduation at rest — 3px, no label — but it
 * is a real link (tab stop, not aria-hidden), its label appears only near the
 * lens's peak (a steeper curve than the section labels, because at a 3px pitch
 * the section curve would print five labels on top of one another), and the
 * spy observes its id: the active child takes the active ink and its section
 * stays lit as the parent. No `children`, no change.
 *
 * HEADING DISCOVERY STAYS THE CONSUMER'S. `toc` is the contract for both
 * variants — reading `<section id>` and its `<h2>` out of the DOM is app
 * knowledge and does not belong in the package.
 *
 * @param {Array<{id: string, label: string, children?: Array<{id: string, label: string}>}>} toc  headings to render + observe; RAIL: `children` are the section's entries, one tick each in place of `minors`
 * @param {'list'|'rail'} variant  render (default 'list' — the docs-sidebar column)
 * @param {Function} onNavigate  (event) => void — optional click handler on every link
 * @param {string}   rootMargin  IntersectionObserver rootMargin passed to the
 *                               spy. Default keeps the ported source's tighter
 *                               top band (useScrollSpy's own default is
 *                               '-30% 0px -60% 0px')
 * @param {Element}  root        IntersectionObserver root passed to the spy
 * @param {number}   minors      RAIL: graduations between one heading and the next — the dial's resolution, so literally how many clicks a heading is worth (default 10)
 * @param {number}   falloff     RAIL: the gaussian's sigma in px, measured against the TICK pitch not the label pitch — at 10 graduations of 3px a section spans ~52px, so 14 crosses four or five clicks. Widen it and the whole column swells together, which is a column getting bigger rather than a lens moving over it (default 14)
 * @param {'tick'|'label'|'off'} snap  RAIL: what the lens locks to — `tick` (default) is the safecracker dial, locking to the nearest graduation and holding across its band; `label` locks to headings only, which is the ONLY sensible detent at `minors={0}`; `off` lets the lens follow the pointer continuously, which is the honest fisheye and reads better on a long rail with no graduations
 * @param {'left'|'right'} position  RAIL: which edge it pins to (default 'right')
 * @param {number}   minSections RAIL: render nothing under this many headings — an index of one is noise (default 2)
 * @param {string}   ariaLabel   RAIL: the nav's accessible name (default 'On this page')
 * @param {string}   className   RAIL: extra classes on the nav — where a consumer puts its own breakpoint (olina hides it under `xl`, where the sidenav is the navigation)
 */
export default function DocsToc({
  toc,
  variant = 'list',
  onNavigate,
  rootMargin = '-80px 0px -80% 0px',
  root = null,
  minors = 10,
  falloff = 14,
  snap = 'tick',
  position = 'right',
  minSections = 2,
  ariaLabel = 'On this page',
  className = '',
}) {
  const activeId = useScrollSpy(
    toc.flatMap((item) => [item.id, ...(item.children ?? []).map((c) => c.id)]),
    { rootMargin, root },
  )
  const activeSection = toc.find((item) => item.id === activeId || item.children?.some((c) => c.id === activeId))?.id

  if (variant === 'rail') {
    return (
      <TocRail
        toc={toc}
        activeId={activeId}
        activeSection={activeSection}
        onNavigate={onNavigate}
        minors={minors}
        falloff={falloff}
        snap={snap}
        position={position}
        minSections={minSections}
        ariaLabel={ariaLabel}
        className={className}
      />
    )
  }

  return (
    <nav>
      <ul className="shell-nav-items">
        {toc.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={onNavigate}
              className={`shell-nav-item kol-mono-14${activeSection === item.id ? ' is-active' : ''}`}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function TocRail({ toc, activeId, activeSection, onNavigate, minors, falloff, snap, position, minSections, ariaLabel, className }) {
  const navRef = useRef(null)
  const centresRef = useRef([])
  const frameRef = useRef(0)

  const measure = useCallback(() => {
    const nav = navRef.current
    if (!nav) return
    centresRef.current = [...nav.children].map((el) => {
      const r = el.getBoundingClientRect()
      return r.top + r.height / 2
    })
  }, [])

  const paint = useCallback((y) => {
    const nav = navRef.current
    if (!nav) return

    const marks = centresRef.current
    const targets = snap === 'off'
      ? null
      : snap === 'label'
        ? marks.filter((_, i) => nav.children[i]?.tagName === 'A')
        : marks
    const focus = y == null
      ? null
      : !targets?.length
        ? y
        : targets.reduce((best, c) => (Math.abs(c - y) < Math.abs(best - y) ? c : best), targets[0])

    marks.forEach((c, i) => {
      const m = focus == null ? 0 : Math.exp(-(((focus - c) / falloff) ** 2))
      nav.children[i]?.style.setProperty('--m', m.toFixed(3))
    })
  }, [falloff, snap])

  const onMove = useCallback((e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const y = e.clientY
    cancelAnimationFrame(frameRef.current)
    frameRef.current = requestAnimationFrame(() => paint(y))
  }, [paint])

  const onLeave = useCallback(() => {
    cancelAnimationFrame(frameRef.current)
    frameRef.current = requestAnimationFrame(() => paint(null))
  }, [paint])

  useEffect(() => {
    paint(null)
    window.addEventListener('resize', measure)
    return () => {
      window.removeEventListener('resize', measure)
      cancelAnimationFrame(frameRef.current)
    }
  }, [measure, paint, toc])

  if (toc.length < minSections) return null

  return (
    <nav
      ref={navRef}
      aria-label={ariaLabel}
      data-position={position}
      onPointerEnter={(e) => { measure(); e.currentTarget.dataset.live = '' }}
      onPointerMove={onMove}
      onPointerLeave={(e) => { delete e.currentTarget.dataset.live; onLeave() }}
      className={`kol-toc kol-toc--${position} ${className}`.trim()}
    >
      {toc.flatMap(({ id, label, children }, i) => {
        const active = id === activeSection
        const row = (
          <a
            key={id}
            href={`#${id}`}
            onClick={onNavigate}
            aria-current={active ? 'true' : undefined}
            data-major=""
            data-active={active ? '' : undefined}
            className="kol-toc-row"
          >
            <span className="kol-toc-label kol-helper-12 text-meta">{label}</span>
            <span aria-hidden="true" className="kol-toc-rule" />
          </a>
        )
        if (children?.length) {
          return [row, ...children.map((c) => {
            const on = c.id === activeId
            return (
              <a
                key={c.id}
                href={`#${c.id}`}
                onClick={onNavigate}
                aria-current={on ? 'true' : undefined}
                data-active={on ? '' : undefined}
                className="kol-toc-row kol-toc-tick kol-toc-child"
              >
                <span className="kol-toc-label kol-helper-10 text-meta">{c.label}</span>
                <span aria-hidden="true" className="kol-toc-rule" />
              </a>
            )
          })]
        }
        if (i === toc.length - 1) return [row]
        return [row, ...Array.from({ length: minors }, (_, k) => (
          <span key={`${id}-tick-${k}`} aria-hidden="true" className="kol-toc-row kol-toc-tick">
            <span className="kol-toc-rule" />
          </span>
        ))]
      })}
    </nav>
  )
}
