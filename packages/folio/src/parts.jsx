/* Folio — its own small parts: the frame's paper, the mark and the generated book jacket. The /mockups screens and
   their type constants left with plan-2026-12-06-folio-in-kolbox W5.2 (_local/retired/162-folio-in-kolbox/w5/). */
import { useLayoutEffect, useRef, useState } from 'react'
import { IconLoader as KolIcon } from '@kolkrabbi/kol-icons'
import markSrc from './assets/mark.svg'
import fieldBlue from './assets/field-blue.svg'
import fieldOchre from './assets/field-ochre.svg'
import fieldViolet from './assets/field-violet.svg'
import fieldSage from './assets/field-sage.svg'
import fieldRose from './assets/field-rose.svg'

/* the face is the DS's Inter (kol-theme ≥ 0.211, /fonts/inter); `attrs` carries /demo-4's theme, palette, accent */
export function FolioFrame({ className = 'max-w-[1440px]', attrs, children }) {
  return (
    <div {...attrs} className="min-h-screen bg-folio-paper font-folio leading-[1.21] text-folio-ink">
      <div className={`mx-auto flex flex-col ${className}`}>{children}</div>
    </div>
  )
}

/* the editor's (FolioWrite, EditorChrome) until W4 carries fxr's writer; every other folio file draws IconLoader itself */
export const Icon = ({ name, size = 16 }) => <KolIcon name={name} size={size} />

export function Mark({ src = markSrc, size = 24 }) {
  /* the mark is drawn in ink; on Folio's night paper it turns with the ink (the page's theme: the reader's frame and the
     rail head both read it, where each inverted it once and the writer's head twice, plan-2026-12-09-folio-review-2 5.3) */
  return <img alt="" src={src} width={size} height={size} className="block shrink-0 [[data-theme=dark]_&]:invert" />
}

/* ── the abstract jacket: drawn once at the shelf size, scaled to any width ── */

const J = { w: 201.33, h: 281.862 }

const Band = ({ top, h, color, left = 0, w = J.w }) => (
  <div className="absolute" style={{ top, left, width: w, height: h, background: color }} />
)

const Field = ({ src, box: [left, top, width, height], inset }) => (
  <div className="absolute" style={{ left, top, width, height }}>
    <div className="absolute" style={{ inset }}><img alt="" src={src} className="block size-full max-w-none" /></div>
  </div>
)

const PAPER = '#eeeadc'
const ART = {
  blue: <>
    <Field src={fieldBlue} box={[49.26, 128.51, 107.09, 117.799]} inset="-16.36% -18%" />
    {[224.89, 167.06, 109.23].map(t => <Band key={t} top={t} h={28.914} color={PAPER} />)}
  </>,
  terracotta: <>
    <div className="absolute blur-[9.638px]" style={{ left: 47.12, top: 130.65, width: 107.09, height: 95.31, background: '#d98657' }} />
    {[223.82, 165.99, 108.16].map(t => <Band key={t} top={t} h={31.056} color="#e9a1a3" />)}
  </>,
  ochre: <>
    <Field src={fieldOchre} box={[46.05, 122.08, 109.232, 107.09]} inset="-19% -18.63%" />
    <Band top={161.71} h={119.941} color={PAPER} />
  </>,
  violet: <>
    <Field src={fieldViolet} box={[58.9, 134.93, 87.814, 117.799]} inset="-12.73% -17.07%" />
    {[250.59, 222.75, 194.9, 167.06, 139.22, 111.37].map(t => <Band key={t} top={t} h={12.851} color="#e5d9e8" />)}
  </>,
  sage: <>
    <Field src={fieldSage} box={[10.71, 164.92, 175.628, 74.963]} inset="-24.29% -10.37%" />
    {[152.07, 82.46, 12.85].map(l => <Band key={l} top={111.37} left={l} w={32.127} h={171.345} color="#dae2cd" />)}
  </>,
  rose: <>
    <Field src={fieldRose} box={[42.84, 134.93, 117.799, 107.09]} inset="-21% -19.09%" />
    <Band top={217.39} h={27.844} color="#eeddd6" />
    <Band top={117.8} h={66.396} color={PAPER} />
  </>,
}

/* the same six patterns, drawn in any colourway (/demo-4's generated covers): the soft field is a blurred ellipse in the
   colourway's field colour — the blur each edition's SVG carries — so a pattern can wear another edition's colours */
const Glow = ({ box: [left, top, width, height], blur, color, rect }) => (
  <div className="absolute" style={{ left, top, width, height, background: color, filter: `blur(${blur}px)`, borderRadius: rect ? 0 : '50%' }} />
)
const PATTERN = {
  blue: (c) => <>
    <Glow box={[49.26, 128.51, 107.09, 117.799]} blur={9.638} color={c.field} />
    {[224.89, 167.06, 109.23].map(t => <Band key={t} top={t} h={28.914} color={c.paper} />)}
  </>,
  terracotta: (c) => <>
    <Glow box={[47.12, 130.65, 107.09, 95.31]} blur={9.638} color={c.field} rect />
    {[223.82, 165.99, 108.16].map(t => <Band key={t} top={t} h={31.056} color={c.band} />)}
  </>,
  ochre: (c) => <>
    <Glow box={[46.05, 122.08, 109.232, 107.09]} blur={10.174} color={c.field} />
    <Band top={161.71} h={119.941} color={c.paper} />
  </>,
  violet: (c) => <>
    <Glow box={[58.9, 134.93, 87.814, 117.799]} blur={7.496} color={c.field} />
    {[250.59, 222.75, 194.9, 167.06, 139.22, 111.37].map(t => <Band key={t} top={t} h={12.851} color={c.band} />)}
  </>,
  sage: (c) => <>
    <Glow box={[10.71, 164.92, 175.628, 74.963]} blur={9.103} color={c.field} />
    {[152.07, 82.46, 12.85].map(l => <Band key={l} top={111.37} left={l} w={32.127} h={171.345} color={c.band} />)}
  </>,
  rose: (c) => <>
    <Glow box={[42.84, 134.93, 117.799, 107.09]} blur={11.245} color={c.field} />
    <Band top={217.39} h={27.844} color={c.band} />
    <Band top={117.8} h={66.396} color={c.paper} />
  </>,
}
export const PATTERNS = Object.keys(PATTERN)

/* the jacket's own ratio, for a frame that wants the book's shape (the home's cards) */
export const JACKET_RATIO = `${J.w} / ${J.h}`

/* `width="fill"`: as wide as its parent, measured, so a card's cover is the book edge to edge */
export function Jacket({ book, width }) {
  const box = useRef(null)
  const [w, setW] = useState(typeof width === 'number' ? width : 0)
  useLayoutEffect(() => {
    if (width !== 'fill') return
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width))
    ro.observe(box.current.parentElement)
    return () => ro.disconnect()
  }, [width])
  const size = width === 'fill' ? w : width
  const s = size / J.w
  return (
    <div ref={box} className="relative shrink-0 overflow-hidden rounded-[1px]" style={{ width: size, height: J.h * s }}>
      <div className="absolute left-0 top-0 origin-top-left" style={{ width: J.w, height: J.h, background: book.bg, color: book.ink, transform: `scale(${s})` }}>
        <p className="absolute left-[14.99px] top-[262.37px] w-[176.699px] truncate text-[6.961px] font-semibold tracking-[0.1606px]">{book.foot ?? book.author.toUpperCase()}</p>
        <div className="absolute left-[14.99px] top-[38.55px] w-[175.628px] font-bold leading-[1.02] tracking-[-0.8567px]" style={{ fontSize: book.titleSize ?? 25.702 }}>
          {book.cover
            ? book.cover.map(line => <p key={line}>{line}</p>)
            : <p className="line-clamp-2 break-words">{book.coverTitle ?? book.title}</p>}
          {book.subtitle && <p className="mt-1 line-clamp-2 text-[9px] font-semibold leading-[1.25] tracking-[0.1px]">{book.subtitle}</p>}
        </div>
        <p className="absolute left-[14.99px] top-[13.92px] w-[171.345px] text-[6.961px] font-semibold tracking-[0.8567px]">{book.series ?? 'THE FOLIO EDITIONS'}</p>
        {book.colours ? PATTERN[book.pattern](book.colours) : ART[book.art]}
      </div>
    </div>
  )
}
