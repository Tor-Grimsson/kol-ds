import { useCallback, useRef, useState } from 'react'
import SliderPanel from './SliderPanel.jsx'
import ControlSliderGroup from './ControlSliderGroup.jsx'
import { warnOnce } from '../utilities/Lights.jsx'

/** The handle at each size. */
const HANDLE = { sm: 12, lg: 16 }

/**
 * ControlSlider: A track to pick a number on. A track to pick a number, or a range, between two ends.
 *
 * Only the track: a ControlGroup puts the value beside it, a LabeledControl the words. Arrow keys move it one step, and Alt and a
 * press put it back. A ControlSliderGroup is the same with marks beside the track.
 *
 * @param {number|[number, number]}             [value=0]                  the value; with two knobs both ends, `[low, high]`
 * @param {Function}                            onChange                   `(next) => void`, a number, or `[low, high]` with two knobs
 * @param {number}                              [min=0]                    the low end
 * @param {number}                              [max=100]                  the high end
 * @param {number}                              [step=1]                   how far the value moves at a time
 * @param {'simple'|'fader'|'scrub'|'panel'}    [variant='simple']         a round handle, a wide cap, a video's scrubber, or the slider of a hardware panel
 * @param {1|2}                                 [knobs=1]                  `simple`: two handles, `value` as `[low, high]`; the part between them drags both
 * @param {'sm'|'lg'}                           [size='sm']                the handle: 12 or 16, with a ring of the ground around it
 * @param {number[]}                            [stops]                    one knob only: values marked on the track
 * @param {number}                              [fillFrom]                 `simple` with one knob: the value the fill starts at, 0 on a track that crosses 0; unset, the low end
 * @param {number}                              [defaultValue]             where an Alt-click puts it back; unset, `min`
 * @param {boolean}                             [disabled=false]           cannot be moved
 * @param {'horizontal'|'vertical'}             [direction='horizontal']   `vertical` stands it upright
 * @param {number|string}                       [length]                   the track's length in px, or a CSS length on `panel`; unset, it fills the row, and upright it is 96, 60 on `panel`, 128 on `fader`
 * @param {number|null}                         [playhead=null]            two knobs only: a marker between the ends
 * @param {Function}                            [onPlayheadChange]         two knobs only: `(next) => void`; set, the marker can be dragged and a press on the track moves it
 * @param {string}                              [track]                    `simple` with one knob: a CSS background for the whole track, end to end, such as a gradient; there is no filled part, so `fillFrom` does nothing
 * @param {string}                              [label]                    panel only: the words before the track
 * @param {Function}                            [onHold]                   panel only: a long press on a touch screen, `({ label, value, min, max, step }) => void`
 * @param {Function}                            [onDragState]              `(on) => void`, a finger's drag starting and ending; a finger moves it slower the further it is off the track, and in a phone screen so does a mouse
 * @param {Object}                              [style]                    on the outer box; set `--kol-slider-track` or `--kol-slider-playhead` here
 * @param {string}                              [id]                       the track's id, so a label elsewhere reaches it; with two knobs, the low end's
 * @param {string}                              [aria-label]               its name
 * @param {string}                              [className]                extra classes
 */
export default function ControlSlider({ variant: asked = 'simple', knobs, size = 'sm', direction, length, label, onHold, ...props }) {
  if (asked === 'range') warnOnce('ControlSlider variant="range" is now knobs={2}')
  if (asked === 'single') warnOnce('ControlSlider variant="single" is now variant="simple"')
  const variant = asked === 'range' || asked === 'single' ? 'simple' : asked
  const two = asked === 'range' || knobs === 2
  if (variant === 'panel') {
    const { value, onChange, min, max, step } = props
    return <SliderPanel value={value} onChange={onChange} min={min} max={max} step={step} label={label} direction={direction} height={length} onHold={onHold} />
  }
  if (variant === 'fader') {
    const { stops, fillFrom, track, playhead, onPlayheadChange, onDragState, style, id, ...rest } = props
    return <ControlSliderGroup variant="fader" size={size} direction={direction} length={length} {...rest} />
  }
  const sized = `${size === 'lg' ? 'control-slider--lg ' : ''}${props.className ?? ''}`
  return two ? <Range size={size} vertical={direction === 'vertical'} length={length} {...props} className={sized} /> : <Single scrub={variant === 'scrub'} vertical={direction === 'vertical'} length={length} {...props} className={sized} />
}
ControlSlider.kolControl = 'slider'

const at = (v, min, max) => (max > min ? Math.min(1, Math.max(0, (v - min) / (max - min))) : 0)
const box = (className) => `control-slider flex min-w-0 shadow-none ${className}`.trim()

function Single({ value = 0, onChange, min = 0, max = 100, step = 1, stops, fillFrom, track, defaultValue, disabled = false, scrub, vertical, length, onDragState, style, id, className = '', 'aria-label': ariaLabel, 'aria-describedby': describedBy }) {
  const rangeRef = useRef(null)
  const touch = useRef(null)
  const [drag, setDrag] = useState(null)
  const live = useRef({})
  live.current = { min, max, step, onChange, onDragState }

  const onTouchDown = (e) => {
    if (touch.current || disabled || !onChange || e.button > 0) return
    const phone = e.currentTarget.closest('[data-density]')?.dataset.density === 'phone'
    if (!phone && (e.pointerType !== 'touch' || !window.matchMedia('(pointer: coarse)').matches)) return
    const input = rangeRef.current
    if (!input) return
    const r = input.getBoundingClientRect()
    if (e.clientX < r.left - 8 || e.clientX > r.right + 8) return
    const pad = parseFloat(getComputedStyle(input).paddingLeft) || 0
    const s = { id: e.pointerId, x: e.clientX, x0: e.clientX, y0: e.clientY, left: r.left + pad, width: r.width - 2 * pad, mid: r.top + r.height / 2, at: value, on: false }
    touch.current = s
    if (e.pointerType !== 'touch') e.preventDefault()
    const put = (v) => {
      const { min: lo, max: hi, step: st, onChange: set } = live.current
      const dec = String(st).split('.')[1]?.length ?? 0
      set(Number(Math.min(hi, Math.max(lo, lo + Math.round((v - lo) / st) * st)).toFixed(dec)))
    }
    const move = (ev) => {
      if (ev.pointerId !== s.id) return
      if (!s.on) {
        const dx = Math.abs(ev.clientX - s.x0)
        if (dx < 5 || dx < Math.abs(ev.clientY - s.y0)) return
        s.on = true
        s.x = ev.clientX
        live.current.onDragState?.(true)
        setDrag({ speed: 1 })
      }
      const { min: lo, max: hi } = live.current
      const d = Math.abs(ev.clientY - s.mid)
      const speed = d <= 16 ? 1 : d <= 40 ? 1 - 0.5 * (d - 16) / 24 : d <= 120 ? 0.5 - 0.4 * (d - 40) / 80 : 0.1
      s.at = Math.min(hi, Math.max(lo, s.at + (ev.clientX - s.x) / s.width * (hi - lo) * speed))
      s.x = ev.clientX
      setDrag({ speed })
      put(s.at)
    }
    const end = (ev) => {
      if (ev.pointerId !== s.id) return
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', end)
      window.removeEventListener('pointercancel', end)
      touch.current = null
      if (s.on) { setDrag(null); live.current.onDragState?.(false); return }
      if (ev.type !== 'pointerup' || Math.hypot(ev.clientX - s.x0, ev.clientY - s.y0) > 5) return
      const { min: lo, max: hi } = live.current
      put(lo + Math.min(1, Math.max(0, (ev.clientX - s.left) / s.width)) * (hi - lo))
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', end)
    window.addEventListener('pointercancel', end)
  }

  const onReset = (e) => {
    if (!e.altKey || !onChange || disabled) return
    e.preventDefault()
    onChange(defaultValue ?? min)
  }

  const now = at(value, min, max)
  const from = fillFrom == null ? 0 : at(fillFrom, min, max)
  const long = vertical ? length ?? 96 : length
  const input = (
    <input
      ref={rangeRef}
      id={id}
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange?.(Number(e.target.value))}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-describedby={describedBy}
      className={`${scrub ? 'kol-playback-scrub' : 'slider-black cursor-pointer disabled:cursor-default'} disabled:opacity-50 ${vertical ? '-rotate-90 flex-none' : long ? 'flex-none' : 'flex-1 w-full min-w-0'}`}
      style={{ '--p': `${Math.max(now, from) * 100}%`, ...(fillFrom != null && { '--p0': `${Math.min(now, from) * 100}%` }), ...(track && { '--kol-slider-paint': track }), ...(long && { width: long, ...(vertical && { touchAction: 'pan-x' }) }) }}
    />
  )
  if (vertical) return <div className={`inline-flex w-6 items-center justify-center ${className}`.trim()} style={{ height: long, ...style }} onClick={onReset}>{input}</div>

  const touchBox = scrub ? {} : {
    'data-slider-touch': '',
    'data-slider-drag': drag ? '' : undefined,
    'data-slider-speed': drag && drag.speed < 1 ? `${Math.round(drag.speed * 100)} %` : undefined,
    'data-slider-high': drag && at(value, min, max) > 0.5 ? '' : undefined,
    onPointerDown: onTouchDown,
  }
  return (
    <div className={box(`${scrub ? 'h-7 ' : ''}${className}`)} style={{ ...(long && { flex: 'none' }), ...style }} onClick={onReset} {...touchBox}>
      {stops?.length > 0 && !scrub ? (
        <span className={`relative flex items-center ${long ? 'flex-none' : 'min-w-0 flex-1'}`}>
          {input}
          {stops.map((v) => (
            <span key={v} data-slider-stop={v} className="pointer-events-none absolute top-[calc(50%+6px)] size-0.5 -translate-x-1/2 rounded-full bg-oq-64"
              style={{ left: `calc(var(--kol-slider-field-px, 0px) + 6px + (100% - 12px - 2 * var(--kol-slider-field-px, 0px)) * ${at(v, min, max)})` }} />
          ))}
        </span>
      ) : input}
    </div>
  )
}

function Range({ value, onChange, min = 0, max = 100, step = 1, disabled = false, size = 'sm', vertical, length, playhead = null, onPlayheadChange, style, id, className = '', 'aria-label': ariaLabel, 'aria-describedby': describedBy }) {
  const trackRef = useRef(null)
  const [low, high] = [value?.[0] ?? min, value?.[1] ?? max]
  const named = (end) => (ariaLabel ? `${ariaLabel}, ${end}` : end)
  const handle = HANDLE[size] ?? HANDLE.sm
  const long = vertical ? length ?? 96 : length

  const seekTo = useCallback((clientX) => {
    const el = trackRef.current
    if (!onPlayheadChange || !el) return
    const rect = el.getBoundingClientRect()
    onPlayheadChange(min + Math.max(0, Math.min(1, (clientX - rect.left) / rect.width)) * (max - min))
  }, [min, max, onPlayheadChange])

  const dragPlayhead = (e) => {
    if (!onPlayheadChange) return
    e.preventDefault()
    seekTo(e.clientX)
    const onMove = (me) => seekTo(me.clientX)
    const onUp = () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  }

  const dragBoth = (e) => {
    if (e.button !== 0 || !onChange) return
    e.preventDefault()
    const el = e.currentTarget
    const perPx = (max - min) / (el.parentElement.offsetWidth - handle)
    const along = (ev) => (vertical ? -ev.clientY : ev.clientX)
    const x = along(e)
    const decimals = String(step).split('.')[1]?.length ?? 0
    el.setPointerCapture(e.pointerId)
    const move = (ev) => {
      const by = Math.max(min - low, Math.min(max - high, Math.round(((along(ev) - x) * perPx) / step) * step))
      onChange([Number((low + by).toFixed(decimals)), Number((high + by).toFixed(decimals))])
    }
    const stop = () => { el.onpointermove = null }
    el.onpointermove = (ev) => (ev.buttons & 1 ? move(ev) : stop())
    el.onpointerup = el.onpointercancel = el.onlostpointercapture = stop
  }

  const place = (v) => `calc(${handle / 2}px + (100% - ${handle}px) * ${at(v, min, max)})`
  const end = (name, v, next, z, more) => (
    <input type="range" min={min} max={max} step={step} value={v} disabled={disabled} aria-label={named(name)} aria-describedby={describedBy}
      onChange={(e) => onChange?.(next(Number(e.target.value)))} className="kol-slider-range" style={{ zIndex: z }} {...more} />
  )
  const track = (
    <div
      ref={trackRef}
      className={`kol-slider-dual ${disabled ? 'opacity-50' : ''}`.trim()}
      style={{ ...(onPlayheadChange && { cursor: 'pointer' }), ...(long && { width: long, flex: 'none' }) }}
      onPointerDown={(e) => { if (e.target === e.currentTarget) seekTo(e.clientX) }}
    >
      <div className="kol-slider-dual-rail" />
      <div className="kol-slider-dual-run" style={{ left: place(low), right: `calc(${handle / 2}px + (100% - ${handle}px) * ${1 - at(high, min, max)})` }} />
      {playhead != null && max > min && <div className="kol-slider-dual-playhead" style={{ left: place(playhead) }} onPointerDown={dragPlayhead} />}
      {end('low', low, (v) => [Math.min(v, high), high], at(low, min, max) > 0.5 ? 3 : 1, { id })}
      {end('high', high, (v) => [low, Math.max(v, low)], 2)}
      {!disabled && <div data-between="" onPointerDown={dragBoth} className="absolute inset-y-0 z-[5] cursor-grab touch-none active:cursor-grabbing"
        style={{ left: `calc(${handle}px + (100% - ${handle}px) * ${at(low, min, max)})`, right: `calc(${handle}px + (100% - ${handle}px) * ${1 - at(high, min, max)})` }} />}
    </div>
  )
  if (vertical) return <div className={`inline-flex w-6 items-center justify-center ${className}`.trim()} style={{ height: long, ...style }}><div className="flex flex-none -rotate-90" style={{ width: long }}>{track}</div></div>
  return <div className={box(className)} style={{ ...(length && { flex: 'none' }), ...style }}>{track}</div>
}
