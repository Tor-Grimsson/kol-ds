import { Children, createContext, isValidElement, useContext, useRef, useState } from 'react'
import useGrabEdge from '../hooks/useGrabEdge.js'
import { GRAB_COLUMN } from '../utilities/motion.js'
import { moveSplit, startSizes, keyStep } from '../utilities/resizable.js'

const GroupCtx = (globalThis[Symbol.for('@kolkrabbi/kol-component/ResizableGroup')] ??= createContext(null))
const SlotCtx = (globalThis[Symbol.for('@kolkrabbi/kol-component/ResizableSlot')] ??= createContext(null))

/**
 * ResizableGroup — Panels with handles between them. Panels side by side, or stacked, with handles between them that move space from one to the next.
 *
 * @param {'horizontal'|'vertical'} [direction='horizontal']  left to right, or top to bottom
 * @param {Function} [onLayout]  `(sizes) => void` with every panel's size in percent, after each change
 * @param {string}   [className]
 * @param {ReactNode} children   ResizablePanel and ResizableHandle, in order; a group nests inside a panel
 */
export function ResizableGroup({ direction = 'horizontal', onLayout, className = '', children, ...rest }) {
  const horizontal = direction === 'horizontal'
  const items = Children.toArray(children)
  const panels = items.filter((c) => isValidElement(c) && c.type === ResizablePanel)
  const limits = panels.map((p) => ({ min: p.props.minSize ?? 0, max: p.props.maxSize ?? 100 }))
  const [sizes, setSizes] = useState(() => startSizes(panels.map((p) => p.props.defaultSize)))
  const ref = useRef(null)
  const apply = (next) => { setSizes(next); onLayout?.(next) }
  const group = { horizontal, sizes, limits, apply, ref }
  let p = -1
  return (
    <GroupCtx.Provider value={group}>
      <div ref={ref} data-resizable-group={direction} className={`flex min-h-0 min-w-0 ${horizontal ? 'flex-row' : 'flex-col'} ${className || 'h-full w-full'}`.trim()} {...rest}>
        {items.map((child, k) => {
          if (isValidElement(child) && child.type === ResizablePanel) { p += 1; return <SlotCtx.Provider key={child.key ?? `p${k}`} value={{ panel: p }}>{child}</SlotCtx.Provider> }
          if (isValidElement(child) && child.type === ResizableHandle) return <SlotCtx.Provider key={child.key ?? `h${k}`} value={{ handle: p }}>{child}</SlotCtx.Provider>
          return child
        })}
      </div>
    </GroupCtx.Provider>
  )
}

/**
 * ResizablePanel — One panel of a ResizableGroup. Sized in percent of the group.
 *
 * @param {number} [defaultSize]  its starting size in percent; panels without one share what is left
 * @param {number} [minSize=0]    the smallest it can be dragged to, in percent
 * @param {number} [maxSize=100]  the largest it can be dragged to, in percent
 * @param {string} [className]
 */
export function ResizablePanel({ defaultSize, minSize, maxSize, className = '', children, ...rest }) {
  const group = useContext(GroupCtx)
  const slot = useContext(SlotCtx)
  const size = group?.sizes[slot?.panel] ?? defaultSize ?? 100
  return (
    <div data-resizable-panel={slot?.panel} data-min-size={minSize} data-max-size={maxSize} className={`relative min-h-0 min-w-0 overflow-hidden ${className}`.trim()} style={{ flex: `${size} 1 0px` }} {...rest}>
      {children}
    </div>
  )
}

function useDrag({ axis, onStart, onDrag, onEnd }) {
  const [dragging, setDragging] = useState(false)
  const start = useRef(null)
  const at = (e) => (axis === 'x' ? e.clientX : e.clientY)
  return {
    dragging,
    onPointerDown: (e) => { if (e.button > 0) return; e.preventDefault(); e.currentTarget.setPointerCapture(e.pointerId); start.current = at(e); setDragging(true); onStart?.() },
    onPointerMove: (e) => { if (start.current != null) onDrag?.(at(e) - start.current) },
    onPointerUp: (e) => { if (start.current == null) return; e.currentTarget.releasePointerCapture(e.pointerId); start.current = null; setDragging(false); onEnd?.() },
    onPointerCancel: () => { if (start.current == null) return; start.current = null; setDragging(false); onEnd?.() },
  }
}

function SplitHandle({ group, index, withHandle, className }) {
  const axis = group.horizontal ? 'x' : 'y'
  const base = useRef(null)
  const total = () => {
    const els = group.ref.current?.querySelectorAll(':scope > [data-resizable-panel]') ?? []
    return [...els].reduce((s, el) => s + (group.horizontal ? el.offsetWidth : el.offsetHeight), 0) || 1
  }
  const drag = useDrag({
    axis,
    onStart: () => { base.current = { sizes: group.sizes, px: total() } },
    onDrag: (d) => group.apply(moveSplit(base.current.sizes, index, (d / base.current.px) * 100, group.limits)),
  })
  const a = group.sizes[index] ?? 0
  const lim = group.limits[index] ?? { min: 0, max: 100 }
  const onKeyDown = (e) => {
    const step = keyStep(e.key, e.shiftKey, group.horizontal)
    if (step == null) return
    e.preventDefault()
    const delta = step === 'min' ? -Infinity : step === 'max' ? Infinity : step
    group.apply(moveSplit(group.sizes, index, delta, group.limits))
  }
  const { dragging, ...events } = drag
  return (
    <div
      role="separator"
      tabIndex={0}
      aria-orientation={group.horizontal ? 'vertical' : 'horizontal'}
      aria-valuenow={Math.round(a)}
      aria-valuemin={lim.min}
      aria-valuemax={lim.max}
      aria-label="Resize"
      onKeyDown={onKeyDown}
      className={`kol-resizable-split ${dragging ? 'is-dragging' : ''} ${className}`.replace(/\s+/g, ' ').trim()}
      {...events}
    >
      {withHandle && (
        <span aria-hidden className={`kol-resizable-grip absolute left-1/2 top-1/2 z-[1] -translate-x-1/2 -translate-y-1/2 rounded-[var(--kol-radius-4)] border border-(--kol-ui-line) bg-(--kol-surface-primary) ${group.horizontal ? 'h-4 w-3' : 'h-3 w-4'}`} />
      )}
    </div>
  )
}

/**
 * ResizableHandle — The line between two panels. The line between two panels of a ResizableGroup, dragged or keyed to move space; or, outside a
 * group, a line on the edge of one thing that reports the drag in pixels.
 *
 * In a group: drag it, or focus it and use the arrows (1 %, Shift 10 %), Home and End.
 * Outside a group (pixel mode): `axis`, `onStart`, `onDrag(distance)`, `onEnd`, and `onKey(e)` for the keys, which
 * returns true when it used the key; `value`, `min` and `max` are read out as its aria values.
 *
 * @param {boolean}  [withHandle=false]  a grip on the line
 * @param {'x'|'y'}  [axis]       pixel mode: `x` drags sideways, `y` up and down
 * @param {Function} [onStart]    pixel mode: the drag began
 * @param {Function} [onDrag]     pixel mode: `(distance) => void`, pixels from where the drag began
 * @param {Function} [onEnd]      pixel mode: the drag ended
 * @param {Function} [onKey]      pixel mode: `(event) => boolean`, true when the key was used
 * @param {number}   [value]      pixel mode: the size it sets, for its aria value
 * @param {number}   [min]        pixel mode: the smallest size
 * @param {number}   [max]        pixel mode: the largest size
 * @param {object}   [grab]       pixel mode: the grab pill's tuning (useGrabEdge); defaults to the column browser's
 * @param {string}   [label='Resize']
 * @param {string}   [className]  pixel mode: replaces the line's own classes (a Rail draws its grab pill)
 */
export function ResizableHandle({ withHandle = false, axis = 'x', onStart, onDrag, onEnd, onKey, value, min, max, grab = GRAB_COLUMN, label = 'Resize', className, ...rest }) {
  const group = useContext(GroupCtx)
  const slot = useContext(SlotCtx)
  if (group && slot?.handle != null) return <SplitHandle group={group} index={slot.handle} withHandle={withHandle} className={className ?? ''} />
  return <EdgeHandle {...{ axis, onStart, onDrag, onEnd, onKey, value, min, max, grab, label, className }} {...rest} />
}

function EdgeHandle({ axis, onStart, onDrag, onEnd, onKey, value, min, max, grab, label, className, ...rest }) {
  const ref = useRef(null)
  useGrabEdge(ref, { axis: axis === 'x' ? 'y' : 'x', ...grab })
  const { dragging, ...events } = useDrag({ axis, onStart, onDrag, onEnd })
  const keyed = typeof onKey === 'function'
  return (
    <div
      ref={ref}
      role="separator"
      tabIndex={keyed ? 0 : undefined}
      aria-orientation={axis === 'x' ? 'vertical' : 'horizontal'}
      aria-valuenow={value == null ? undefined : Math.round(value)}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-label={label}
      onKeyDown={keyed ? (e) => { if (onKey(e)) { e.preventDefault(); e.stopPropagation() } } : undefined}
      className={`${className ?? `kol-resizable-handle-${axis}`} ${dragging ? 'is-dragging' : ''}`.trim()}
      {...events}
      {...rest}
    />
  )
}
