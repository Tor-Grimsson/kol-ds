import { useLayoutEffect, useRef, useState } from 'react'
import A4Page, { A4 } from '../atoms/A4Page.jsx'
import QuickLookFrame from '../molecules/QuickLookFrame.jsx'

const PRINT_SAFETY = 8
const CONTENT_H = A4.height - A4.margin * 2 - PRINT_SAFETY
const WHOLE = '.print\\:break-inside-avoid, li:has(img)'
const HEADING = 'h1, h2, h3, p[class*="kol-sans-heading"], p[class*="kol-helper"]'

function breaksOf(el) {
  const box = el.getBoundingClientRect()
  const scale = box.width / (A4.width - A4.margin * 2) || 1
  const total = el.scrollHeight
  const span = (r, more = 0) => [(r.top - box.top) / scale, (r.bottom - box.top) / scale + more]
  const lines = []
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
  const range = document.createRange()
  while (walk.nextNode()) {
    if (!walk.currentNode.data.trim()) continue
    range.selectNodeContents(walk.currentNode)
    const more = walk.currentNode.parentElement.closest(HEADING) ? 40 : 0
    for (const r of range.getClientRects()) lines.push(span(r, more))
  }
  el.querySelectorAll('img, svg, span[class*="border"]').forEach((n) => lines.push(span(n.getBoundingClientRect())))
  const whole = [...el.querySelectorAll(WHOLE)].map((n) => span(n.getBoundingClientRect()))

  const clear = (limit, spans) => {
    let y = limit
    for (let moved = true; moved;) {
      moved = false
      for (const [a, b] of spans) if (a < y - 0.5 && b > y + 0.5) { y = a; moved = true }
    }
    return Math.floor(y)
  }
  const out = [0]
  while (total - out.at(-1) > CONTENT_H) {
    const from = out.at(-1)
    const limit = from + CONTENT_H
    let y = clear(limit, [...lines, ...whole])
    if (y < from + CONTENT_H / 2) y = clear(limit, lines)
    if (y <= from) y = limit
    out.push(y)
  }
  return [...out, total]
}

/**
 * A4Pages: Flows content across A4 sheets. Flows any content across as many real A4 sheets (794 by 1123, 48 margins) as it needs, at natural size.
 * The content is measured once off-screen at the page's content width; a page breaks only at a height that no line of
 * text, no picture and no bordered rule crosses, in any column. A job, study or project card
 * (`.print:break-inside-avoid`, `li:has(img)`) stays whole when that leaves the page at least half full, and a heading
 * takes the start of what it heads with it. The breaks run again on resize, on a picture's load and when a font
 * finishes loading. Each sheet shows its slice by a negative margin, never a transform, because Chrome drops pictures
 * inside a transform when it prints. Printing maps each sheet to one A4 page. Each sheet is an A4Page.
 * Moved from kol-styleguide 2026-12-19, with kol-website record's breaks (A4PagesCutsLines).
 *
 * @param {object} props
 * @param {React.ReactNode} props.children The content to flow across the sheets.
 * @param {string} props.label The document's name; each sheet is labelled "<label>, page n of N".
 * @param {boolean} [props.paged=false] One sheet in view at a time, paged in a QuickLookFrame; print still prints every sheet.
 */
export default function A4Pages({ children, label, paged = false }) {
  const [at, setAt] = useState(0)
  const measureRef = useRef(null)
  const [breaks, setBreaks] = useState([0, CONTENT_H])

  useLayoutEffect(() => {
    const el = measureRef.current
    if (!el) return
    const run = () => setBreaks(breaksOf(el))
    run()
    const ro = new ResizeObserver(run)
    ro.observe(el)
    el.addEventListener('load', run, true)
    document.fonts?.addEventListener('loadingdone', run)
    return () => {
      ro.disconnect()
      el.removeEventListener('load', run, true)
      document.fonts?.removeEventListener('loadingdone', run)
    }
  }, [children])

  const pageCount = Math.max(1, breaks.length - 1)
  const page = Math.min(at, pageCount - 1)

  const sheets = Array.from({ length: pageCount }, (_, k) => {
    const from = breaks[k] ?? 0
    const to = breaks[k + 1] ?? from + CONTENT_H
    return (
      <A4Page key={k} className={paged && k !== page ? 'hidden print:block' : ''} label={`${label}, page ${k + 1} of ${pageCount}`}>
        <div className="kol-a4-clip" style={{ height: to - from }}>
          <div style={{ marginTop: -from }}>{children}</div>
        </div>
      </A4Page>
    )
  })

  const measure = <div ref={measureRef} className="kol-a4-measure" aria-hidden="true">{children}</div>

  if (paged) {
    return (
      <>
        {measure}
        <div className="flex justify-center print:block">
          <QuickLookFrame
            title={label}
            nav={{ index: page, total: pageCount, onPrev: () => setAt((i) => (i - 1 + pageCount) % pageCount), onNext: () => setAt((i) => (i + 1) % pageCount) }}
          >
            <div className="flex justify-center p-6 print:p-0">{sheets}</div>
          </QuickLookFrame>
        </div>
      </>
    )
  }

  return (
    <>
      {measure}
      {sheets}
    </>
  )
}
