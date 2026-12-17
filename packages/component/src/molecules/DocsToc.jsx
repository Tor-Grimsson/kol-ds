import { useCallback, useEffect, useRef } from 'react'
import useScrollSpy from '../hooks/useScrollSpy.js'

/**
 * DocsToc — The headings of a page, with the one you are reading lit.
 *
 * @param {Array}            toc                           `{ id, label, children }` for each heading, in order; each `id` is an element on the page
 * @param {'list'|'rail'}    [variant='list']              a list in the page's side column, or a ruler of ticks at the edge that swells under the pointer
 * @param {Function}         [onNavigate]                  `(event) => void` on every link
 * @param {string}           [rootMargin='-80px 0px -80% 0px']  the band of the screen that counts as being read
 * @param {Element|string}   [root]                        the box that scrolls, or a selector for it, when it is not the page
 * @param {number}           [minors=10]                   rail: the ticks between two headings
 * @param {number}           [falloff=14]                  rail: how far the swell reaches, in pixels
 * @param {'tick'|'label'|'off'} [snap='tick']             rail: what the swell holds still on, a tick, a heading, or nothing
 * @param {'left'|'right'}   [position='right']            rail: the edge it sits on
 * @param {number}           [minSections=2]               rail: shows nothing with fewer headings than this
 * @param {string}           [ariaLabel='On this page']    rail: its name
 * @param {string}           [className]                   rail: extra classes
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
