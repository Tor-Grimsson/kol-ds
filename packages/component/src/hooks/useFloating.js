import { useCallback, useRef, useState } from 'react'

export const FLOATING_MIN_SCALE = 0.35
export const FLOATING_MAX_SCALE = 2.5
export const FLOATING_HANDLES = ['n', 'e', 's', 'w', 'ne', 'nw', 'se', 'sw']
const MIN_HEIGHT = 24
const PRESS_PX = 3
const CURSORS = ['auto', 'default', 'grab', 'nwse-resize', 'nesw-resize']
const ACROSS = { 'top-left': 'bottom-right', 'top-right': 'bottom-left', 'bottom-left': 'top-right', 'bottom-right': 'top-left' }
const HANDLE_AT = { 'top-left': 'nw', 'top-right': 'ne', 'bottom-left': 'sw', 'bottom-right': 'se' }
const PLACE = ['x', 'y', 'scale']
const PLACE_AND_SIZE = [...PLACE, 'width', 'height']

const readBox = (key, fields) => {
  try {
    const kept = JSON.parse(localStorage.getItem(key)) ?? {}
    return Object.fromEntries(fields.filter((k) => Number.isFinite(kept[k])).map((k) => [k, kept[k]]))
  } catch { return {} }
}
const writeBox = (key, box) => { try { localStorage.setItem(key, JSON.stringify(box)) } catch { } }

const room = (el) => {
  const part = el.getBoundingClientRect()
  const parent = el.offsetParent?.getBoundingClientRect()
  if (!parent) return null
  const hold = (d, low, high) => Math.max(low, Math.min(d, high))
  return (dx, dy) => [hold(dx, parent.left - part.left, parent.right - part.right), hold(dy, parent.top - part.top, parent.bottom - part.bottom)]
}

const clamp = (v, low, high) => Math.max(low, Math.min(v, high))

function sizedBy(part, handle, { corner, inside, aspect, minWidth, minHeight, maxWidth, maxHeight }) {
  const from = part.getBoundingClientRect()
  const parent = inside ? part.offsetParent?.getBoundingClientRect() : null
  const [hangsTop, hangsLeft] = [corner.startsWith('top'), corner.endsWith('left')]
  const pullsX = /[ew]/.test(handle), pullsY = /[ns]/.test(handle)
  const goesLeft = pullsX ? handle.includes('w') : !hangsLeft
  const goesUp = pullsY ? handle.includes('n') : !hangsTop
  const widest = Math.min(maxWidth, !parent ? Infinity : goesLeft ? from.right - parent.left : parent.right - from.left)
  const tallest = Math.min(maxHeight, !parent ? Infinity : goesUp ? from.bottom - parent.top : parent.bottom - from.top)
  const ratio = typeof aspect === 'number' ? aspect : from.width / from.height

  return (start, dx, dy, flipped) => {
    const outX = pullsX ? (goesLeft ? -dx : dx) : 0
    const outY = pullsY ? (goesUp ? -dy : dy) : 0
    let width, height
    if ((aspect === 'free') === flipped) {
      const along = pullsX && pullsY ? ((outX * ratio + outY) / (ratio * ratio + 1)) * ratio : pullsX ? outX : outY * ratio
      const wide = pullsX ? from.width : from.height * ratio
      width = clamp(wide + along, Math.max(minWidth, minHeight * ratio), Math.min(widest, tallest * ratio))
      height = width / ratio
    } else {
      width = pullsX ? clamp(from.width + outX, minWidth, widest) : from.width
      height = pullsY ? clamp(from.height + outY, minHeight, tallest) : from.height
    }
    const grownX = width - from.width, grownY = height - from.height
    return {
      ...start,
      x: start.x + (goesLeft === hangsLeft ? (goesLeft ? -grownX : grownX) : 0),
      y: start.y + (goesUp === hangsTop ? (goesUp ? -grownY : grownY) : 0),
      scale: start.scale * (width / from.width),
      width,
      height,
    }
  }
}

/**
 * useFloating: A part moved by a drag and resized by its grip, its edges, or both.
 *
 * `box` is `{ x, y, scale }`, for you to place the part with. Put `onDrag` on the part's `onPointerDown`, and draw
 * `<FloatingGrip {...grip} />` in it for the resize. `dragged()` is true in the click that ends a drag, so a part that is
 * also pressed can leave that click alone.
 *
 * With `resize` `'edges'` or `'both'`, draw `<FloatingEdges {...edges} />` in the part. From the first resize `box` also has
 * `width` and `height`, in px, for you to size the part with; until then the part has the size you gave it. `grip` is null
 * where there is no grip, `edges` where the edges do not resize. The options from `handles` to `maxHeight` are for these two.
 *
 * @param {Object} initial  `{ x, y, scale }`
 * @param {Object} [options]
 * @param {'top-left'|'top-right'|'bottom-left'|'bottom-right'} [options.corner='top-left']  the corner the part hangs from; its grip is at the one across
 * @param {number} [options.width=400]  the part's width at scale 1, so the grip keeps to the pointer
 * @param {boolean} [options.inside=false]  a drag stops at the edges of the nearest positioned parent
 * @param {string} [options.storageKey]  where the box is remembered in this browser; unset, nothing is saved
 * @param {'grip'|'edges'|'both'|false} [options.resize='grip']  what resizes it: the grip, any edge or corner with nothing drawn, both, or nothing
 * @param {string[]} [options.handles]  which of `n e s w ne nw se sw` resize; all eight when unset
 * @param {number} [options.hit=6]  how far from an edge the resize pointer starts, in px, inside and outside
 * @param {'free'|'locked'|number} [options.aspect='free']  any shape, the shape it has, or a width over height
 * @param {string} [options.aspectKey='Shift']  the key that turns locked to free and free to locked while it is held
 * @param {number} [options.minWidth]  0.35 of `width` when unset
 * @param {number} [options.minHeight=24]
 * @param {number} [options.maxWidth]  2.5 of `width` when unset
 * @param {number} [options.maxHeight]  no limit when unset
 * @param {Function} [options.onResize]  `(box) => void`, on every step of a resize
 * @param {Function} [options.onResizeEnd]  `(box) => void`, when a resize ends
 */
export function useFloating(initial, {
  corner = 'top-left', width = 400, inside = false, storageKey,
  resize = 'grip', handles = FLOATING_HANDLES, hit = 6, aspect = 'free', aspectKey = 'Shift',
  minWidth = width * FLOATING_MIN_SCALE, minHeight = MIN_HEIGHT, maxWidth = width * FLOATING_MAX_SCALE, maxHeight = Infinity,
  onResize: onResizeStep, onResizeEnd,
} = {}) {
  const byEdges = resize === 'edges' || resize === 'both'
  const byGrip = resize === 'grip' || resize === 'both'
  const [box, setBox] = useState(() => (storageKey ? { ...initial, ...readBox(storageKey, byEdges ? PLACE_AND_SIZE : PLACE) } : initial))
  const boxRef = useRef(box)
  boxRef.current = box
  const listeners = useRef({})
  listeners.current = { onResizeStep, onResizeEnd }
  const moved = useRef(false)
  const at = ACROSS[corner] ?? 'bottom-right'

  const gesture = useCallback((e, onDelta, { resizes = false, anyCursor = false, flipKey } = {}) => {
    if (e.button !== 0) return
    if (!anyCursor && !CURSORS.includes(getComputedStyle(e.target).cursor)) return
    e.preventDefault()
    e.stopPropagation()
    const px = e.clientX
    const py = e.clientY
    const start = boxRef.current
    let last = start
    let dx = 0, dy = 0
    let flipped = Boolean(flipKey) && e.getModifierState(flipKey)
    moved.current = false
    const step = () => {
      last = onDelta(start, dx, dy, flipped)
      setBox(last)
      if (resizes) listeners.current.onResizeStep?.(last)
    }
    const move = (ev) => {
      dx = ev.clientX - px
      dy = ev.clientY - py
      if (Math.hypot(dx, dy) > PRESS_PX) moved.current = true
      step()
    }
    const key = (ev) => {
      if (ev.key !== flipKey || flipped === (ev.type === 'keydown')) return
      flipped = ev.type === 'keydown'
      if (last !== start) step()
    }
    const up = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
      window.removeEventListener('keydown', key)
      window.removeEventListener('keyup', key)
      if (storageKey && last !== start) writeBox(storageKey, last)
      if (resizes && last !== start) listeners.current.onResizeEnd?.(last)
      setTimeout(() => { moved.current = false })
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    if (flipKey) {
      window.addEventListener('keydown', key)
      window.addEventListener('keyup', key)
    }
  }, [storageKey])

  const onDrag = useCallback((e) => {
    const hold = inside ? room(e.currentTarget) : null
    gesture(e, (start, dx, dy) => {
      const [x, y] = hold ? hold(dx, dy) : [dx, dy]
      return { ...start, x: start.x + x, y: start.y + y }
    })
  }, [gesture, inside])

  const onScale = useCallback((e) => {
    gesture(e, (start, dx, dy) => {
      const out = Math.abs(dx) > Math.abs(dy) ? (at.endsWith('left') ? -dx : dx) : (at.startsWith('top') ? -dy : dy)
      return { ...start, scale: Math.min(FLOATING_MAX_SCALE, Math.max(FLOATING_MIN_SCALE, start.scale + out / width)) }
    }, { resizes: true })
  }, [gesture, at, width])

  const dragged = useCallback(() => moved.current, [])

  const onEdge = (e, handle) => {
    const part = e.currentTarget.offsetParent
    if (!part) return
    if (e.button === 0) e.currentTarget.setPointerCapture(e.pointerId)
    gesture(e, sizedBy(part, handle, { corner, inside, aspect, minWidth, minHeight, maxWidth, maxHeight }), { resizes: true, anyCursor: true, flipKey: aspectKey })
  }

  const onGrip = byEdges ? (e) => onEdge(e, HANDLE_AT[at]) : onScale

  return {
    box, onDrag, setBox, dragged,
    onResize: byGrip ? onGrip : undefined,
    grip: byGrip ? { corner: at, onResize: onGrip } : null,
    edges: byEdges ? { handles, hit, onResize: onEdge } : null,
  }
}
