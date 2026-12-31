import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useFloating } from '../hooks/useFloating.js'
import FloatingGrip from '../atoms/FloatingGrip.jsx'
import FloatingEdges from '../utilities/FloatingEdges.jsx'
import { Tooltip } from '../utilities/Popover.jsx'

/* taxonomy-ok: molecule, a picture box with its head and caption, and the Floating parts that move it */

/**
 * Output: A box with a picture in it. The picture is an image (`src`), a canvas you draw (`canvasRef`), a canvas it draws
 * every frame (`draw`), or any node (`children`). With an image or a canvas, `children` lie over it.
 *
 * @param {string}    [src]              an image's address
 * @param {string}    [alt='']           the image's words
 * @param {object}    [canvasRef]        a canvas, for you to draw
 * @param {object}    [canvasAttrs]      attributes for the `canvasRef` canvas itself, such as `data-*` marks
 * @param {Function}  [draw]             `(ctx, seconds, width, height) => void`, called every frame with a canvas
 * @param {number}    [width]            the canvas's own pixels across; 512 with `draw`
 * @param {number}    [height]           the canvas's own pixels down; 512 with `draw`
 * @param {number}    [pageWidth]        `children` are laid out this wide and shrunk to the box, such as a real page at 1080
 * @param {ReactNode} [children]         the picture, or what lies over it
 * @param {ReactNode} [empty]            the words in place of a picture that is not there
 * @param {string|null} [aspect='1 / 1'] the box's shape as a CSS ratio; null fills the parent; `'auto'` takes the picture's own shape, and a canvas is square until you set its `style.aspectRatio`
 * @param {'contain'|'cover'|'natural'|'compact'} [fit='contain']  all of the picture, the box covered, or the picture at 50 or 30 percent of its pixels from the top left
 * @param {'plain'|'field'|'checker'|'black'|'none'} [ground='plain']  what is behind the picture
 * @param {boolean}   [inset=false]      16 of space around the picture
 * @param {boolean}   [line=false]       a hairline round the box
 * @param {0|2|4|8}   [radius=4]         the box's corners
 * @param {ReactNode} [title]            the head over the picture
 * @param {boolean}   [live]             the head's dot: filled and Live, or empty and Paused; unset, no dot
 * @param {ReactNode} [note]             words at the head's end in place of the dot, such as "1 of 4"
 * @param {ReactNode} [caption]          the words under the picture
 * @param {ReactNode} [size]             the size at the caption's end
 * @param {1|2}       [captionLines=1]   the most lines of a pressed picture's caption
 * @param {Function}  [onClick]          the picture is a button
 * @param {boolean}   [selected=false]   it is the picked one
 * @param {boolean}   [disabled=false]   it cannot be pressed
 * @param {string}    [label]            the button's name when it has no caption, and the floating one's tooltip
 * @param {boolean|object} [floating]    it stands in a corner of the nearest positioned parent, is dragged and resized: `true`, or `{ corner, storageKey, resize, aspect, handles }` as `useFloating` takes them
 * @param {Object[]}  [points]           marks on the picture, `{ x, y, radius }` from 0 to 1; one with a radius has a dashed ring
 * @param {Function}  [onPoints]         `(points) => void`, a mark was dragged or its ring resized
 * @param {Function}  [onPlace]          `(x, y) => void`, a press or drag anywhere on the picture, from 0 to 1
 * @param {number}    [pictureRatio=1]   the picture's width over its height, so the marks sit on it and not on the box
 * @param {string}    [className]        extra classes
 */
const GROUND = {
  plain: 'bg-surface-primary',
  field: 'bg-ui-field',
  checker: 'bg-[repeating-conic-gradient(var(--kol-ui-line)_0_25%,var(--kol-ui-field)_0_50%)] bg-size-[8px_8px]',
  black: 'bg-black',
  none: '',
}
const OWN_SHAPE = 'block h-auto w-full'
const SQUARE = { aspectRatio: '1 / 1' }
const RADIUS = { 0: '', 2: 'rounded-[var(--kol-radius-2)]', 4: 'rounded-[var(--kol-radius-4)]', 8: 'rounded-[var(--kol-radius-8)]' }
const FIT = {
  contain: 'size-full object-contain',
  cover: 'size-full object-cover',
  natural: 'max-w-none origin-top-left scale-50 self-start',
  compact: 'max-w-none origin-top-left scale-[.3] self-start',
}
const CORNER = {
  'bottom-right': 'right-4 bottom-4 mobile:right-2 mobile:bottom-2',
  'bottom-left': 'bottom-4 left-4 mobile:bottom-2 mobile:left-2',
  'top-left': 'top-4 left-4 mobile:top-2 mobile:left-2',
  'top-right': 'top-4 right-4 mobile:top-2 mobile:right-2',
}
const r2 = (n) => Math.round(n * 100) / 100

function useBoxSize(ref, on) {
  const [size, setSize] = useState({ w: 0, h: 0 })
  useLayoutEffect(() => {
    const el = ref.current
    if (!on || !el) return undefined
    const read = () => setSize({ w: el.clientWidth, h: el.clientHeight })
    read()
    const ro = new ResizeObserver(read)
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref, on])
  return size
}

function DrawnCanvas({ draw, width = 512, height = 512, className }) {
  const ref = useRef(null)
  const latest = useRef(draw)
  latest.current = draw
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const start = performance.now()
    let raf = 0
    const tick = (now) => {
      latest.current(ctx, Math.max(0, now - start) / 1000, canvas.width, canvas.height)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])
  return <canvas ref={ref} width={width} height={height} className={className} />
}

const pictureIn = ({ w, h }, ratio) => {
  const iw = Math.min(w, h * ratio), ih = iw / ratio
  return { x: (w - iw) / 2, y: (h - ih) / 2, w: iw, h: ih }
}

function grabPoint({ e, at, img, points, onPoints, onPlace }) {
  if (e.button !== 0 || !img.w) return
  const start = at(e)
  let drag = null
  if (onPoints) points.forEach((p, i) => {
    const d = Math.hypot(start.x - (img.x + p.x * img.w), start.y - (img.y + p.y * img.h)), ring = (p.radius ?? 0) * img.h
    if (!drag && Math.abs(d - ring) <= 6 && ring > 12) drag = { i, ring: true }
    else if (!drag && d <= 10) drag = { i, dx: p.x - (start.x - img.x) / img.w, dy: p.y - (start.y - img.y) / img.h }
  })
  if (!drag && !onPlace) return
  e.preventDefault()
  const el = e.currentTarget
  el.setPointerCapture(e.pointerId)
  const apply = (to) => {
    const x = (to.x - img.x) / img.w, y = (to.y - img.y) / img.h
    if (!drag) return onPlace(r2(x), r2(y))
    onPoints(points.map((p, i) => {
      if (i !== drag.i) return { ...p }
      if (drag.ring) return { ...p, radius: Math.max(0.02, r2(Math.hypot(to.x - (img.x + p.x * img.w), to.y - (img.y + p.y * img.h)) / img.h)) }
      return { ...p, x: r2(x + drag.dx), y: r2(y + drag.dy) }
    }))
  }
  apply(start)
  const move = (ev) => apply(at(ev))
  const up = () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up) }
  el.addEventListener('pointermove', move)
  el.addEventListener('pointerup', up)
  el.addEventListener('pointercancel', up)
}

function Points({ points, img }) {
  const ink = 'var(--kol-accent-primary)'
  return (
    <svg aria-hidden className="pointer-events-none absolute inset-0 size-full overflow-visible">
      {points.map((p, i) => {
        const cx = img.x + p.x * img.w, cy = img.y + p.y * img.h
        return p.radius == null
          ? <circle key={i} data-output-point={i} cx={cx} cy={cy} r="5" fill="none" stroke={ink} strokeWidth="1.5" />
          : (
            <g key={i} data-output-point={i}>
              <circle cx={cx} cy={cy} r={Math.max(4, p.radius * img.h)} fill="none" stroke={ink} strokeWidth="1" strokeDasharray="3 3" />
              <circle cx={cx} cy={cy} r="4" fill={ink} />
            </g>
          )
      })}
    </svg>
  )
}

function Picture({ src, alt = '', canvasRef, canvasAttrs, draw, width, height, pageWidth, children, empty, aspect = '1 / 1', sized = false, fit = 'contain', ground = 'plain', inset = false, line = false, radius = 4, points, onPoints, onPlace, pictureRatio = 1, className = '' }) {
  const box = useRef(null)
  const marks = points ?? []
  const marked = Boolean(points || onPlace)
  const size = useBoxSize(box, marked || pageWidth != null)
  const img = pictureIn(size, pictureRatio)
  const at = (e) => { const r = box.current.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top } }
  const auto = aspect === 'auto'
  const flows = auto && !sized
  const fills = aspect == null || sized
  const media = flows ? OWN_SHAPE : FIT[fit] ?? FIT.contain
  const own = draw ? <DrawnCanvas draw={draw} width={width} height={height} className={media} />
    : canvasRef ? <canvas {...canvasAttrs} ref={canvasRef} width={width} height={height} style={auto ? SQUARE : undefined} className={media} />
      : src ? <img src={src} alt={alt} draggable={false} className={media} /> : null
  const over = `absolute ${inset ? 'inset-4' : 'inset-0'} flex ${fit === 'natural' || fit === 'compact' ? 'justify-start' : 'items-center justify-center'}`
  const layer = flows ? `block h-full ${inset ? 'p-4' : ''}` : over
  const scale = pageWidth ? size.w / pageWidth : 1
  return (
    <span ref={box} data-output-picture onPointerDown={marked ? (e) => grabPoint({ e, at, img, points: marks, onPoints, onPlace }) : undefined}
      style={fills || auto ? undefined : { aspectRatio: aspect }}
      className={`relative block w-full overflow-hidden ${fills ? 'min-h-0 flex-1' : flows ? 'h-full' : ''} ${GROUND[ground] ?? GROUND.plain} ${RADIUS[radius] ?? RADIUS[4]} ${marked ? 'cursor-crosshair touch-none' : ''} ${className}`.replace(/\s+/g, ' ').trim()}>
      {own && <span className={layer}>{own}</span>}
      {children != null && (pageWidth
        ? <span className="absolute top-0 left-0 block origin-top-left" style={{ width: pageWidth, height: scale ? size.h / scale : undefined, scale: String(scale) }}>{children}</span>
        : <span className={own ? over : layer}>{children}</span>)}
      {!own && children == null && empty != null && <span className={`${layer} kol-ui-help text-oq-64`}>{empty}</span>}
      {marks.length > 0 && img.w > 0 && <Points points={marks} img={img} />}
      {line && <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] border border-ui-line" />}
    </span>
  )
}

function FloatingOutput({ floating, label, onClick, className = '', ...picture }) {
  const { corner = 'bottom-right', storageKey, resize = 'edges', aspect = 'locked', handles } = floating === true ? {} : floating
  const { box, onDrag, grip, edges, dragged } = useFloating({ x: 0, y: 0, scale: 1 }, { corner, width: 200, inside: true, storageKey, resize, aspect, handles })
  const sized = box.height !== undefined
  const part = (
    <button type="button" aria-label={label} onClick={(e) => { if (!dragged()) onClick?.(e) }}
      className={`flex w-full flex-col ${sized ? 'h-full' : ''} cursor-grab touch-none overflow-hidden rounded-[var(--kol-radius-4)] shadow-[var(--kol-shadow-float)] outline outline-1 outline-ui-line hover:outline-accent-primary focus-visible:outline-2 focus-visible:outline-accent-primary`}>
      <Picture ground="black" {...picture} sized={sized} />
    </button>
  )
  return (
    <div data-output="floating" onPointerDown={onDrag} style={{ translate: `${box.x}px ${box.y}px`, '--output-scale': box.scale, width: box.width, height: box.height }}
      className={`absolute z-10 w-[calc(200px*var(--output-scale))] mobile:w-[calc(120px*var(--output-scale))] ${CORNER[corner] ?? CORNER['bottom-right']} ${className}`.trim()}>
      {label ? <Tooltip label={label} asChild>{part}</Tooltip> : part}
      {edges && <FloatingEdges {...edges} />}
      {grip && <FloatingGrip {...grip} />}
    </div>
  )
}

export default function Output({ src, alt, canvasRef, canvasAttrs, draw, width, height, pageWidth, children, empty, aspect = '1 / 1', fit, ground, inset, line, radius, points, onPoints, onPlace, pictureRatio,
  title, live, note, caption, size, captionLines = 1, onClick, selected = false, disabled = false, label, floating, className = '', ...rest }) {
  const picture = { src, alt, canvasRef, canvasAttrs, draw, width, height, pageWidth, children, empty, aspect, fit, ground, inset, line, radius, points, onPoints, onPlace, pictureRatio }
  if (floating) return <FloatingOutput floating={floating} label={label} onClick={onClick} className={className} {...picture} />
  const fills = aspect == null ? 'h-full flex-1' : ''
  if (onClick) {
    return (
      <button type="button" data-output="press" aria-pressed={selected} aria-label={label} disabled={disabled} onClick={onClick} {...rest}
        className={`flex min-w-0 cursor-pointer flex-col gap-1 rounded-[var(--kol-radius-4)] border-0 bg-transparent p-1 text-left enabled:hover:bg-ui-field focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-accent-primary disabled:cursor-default disabled:opacity-(--kol-opacity-disabled) aria-pressed:bg-(--kol-ui-selected) enabled:aria-pressed:hover:bg-(--kol-ui-selected) ${fills} ${className}`.replace(/\s+/g, ' ').trim()}>
        <Picture {...picture} />
        {(caption != null || size != null) && (
          <span className="flex w-full min-w-0 items-baseline justify-between gap-2 px-1">
            <span className={`kol-ui-label min-w-0 text-surface-on-primary ${captionLines === 2 ? 'line-clamp-2' : 'truncate'}`}>{caption}</span>
            {size != null && <span className="kol-ui-meta shrink-0 text-oq-64">{size}</span>}
          </span>
        )}
      </button>
    )
  }
  const end = note ?? (live == null ? null : live ? '●  Live' : '○  Paused')
  return (
    <div data-output="" {...rest} className={`flex min-w-0 flex-col ${fills} ${className}`.replace(/\s+/g, ' ').trim()}>
      {(title != null || end != null) && (
        <header className="flex items-baseline justify-between gap-4 pb-4">
          <h3 className="kol-ui-section text-surface-on-primary">{title}</h3>
          {end != null && <span className="kol-ui-help text-oq-64">{end}</span>}
        </header>
      )}
      <Picture {...picture} />
      {(caption != null || size != null) && (
        <div className="flex justify-between gap-2 pt-3">
          <span className="kol-ui-help min-w-0 truncate text-oq-64">{caption}</span>
          {size != null && <span className="kol-ui-meta shrink-0 text-oq-64">{size}</span>}
        </div>
      )}
    </div>
  )
}
