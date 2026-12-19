import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import Input from '../atoms/Input.jsx'
import SliderPanel from './SliderPanel.jsx'
import LabeledControl from './LabeledControl.jsx'

/**
 * Slider — A track to pick a number between two ends.
 *
 * @param {string}                              [label]                    the words before the track
 * @param {number}                              [value=0]                  the value
 * @param {Function}                            onChange                   `(next) => void`, always a plain number
 * @param {number}                              [min=0]                    the low end
 * @param {number}                              [max=100]                  the high end
 * @param {number}                              [step=1]                   how far the value moves at a time
 * @param {number[]}                            [stops]                    values marked on the track
 * @param {'input'|'value'|'none'}              [readout='input']          the value beside the track: a field to type in, plain text, or nothing
 * @param {Function}                            [formatValue]              `(value) => text`, how the value reads
 * @param {number}                              [displayWidth=6]           the readout's width, in characters
 * @param {'rail'}                              [readoutPreset]            `rail` fits the readout to a rail's rows
 * @param {number}                              [defaultValue]             where an Alt-click puts it back; unset, `min`
 * @param {boolean}                             [disabled=false]           cannot be moved
 * @param {'minimal'|'dual'|'scrub'|'panel'}    [variant='minimal']        `dual` has two ends, `scrub` scrubs through a video, `panel` is the slider of a hardware panel
 * @param {'horizontal'|'vertical'}             [direction='horizontal']   `vertical` stands it upright
 * @param {number}                              [size]                     the track's length in px; unset, it fills the row
 * @param {number}                              [height=96]                vertical only: the track's length in px, 60 on `panel`
 * @param {number}                              [value2]                   dual only: the high end's value
 * @param {Function}                            [onChange2]                dual only: `(next) => void` for the high end
 * @param {string}                              [label1]                   dual only: the words over the low end, in place of its value
 * @param {string}                              [label2]                   dual only: the words over the high end
 * @param {number|null}                         [playhead=null]            dual only: a marker between the ends
 * @param {Function}                            [onPlayheadChange]         dual only: `(next) => void`; set, the marker can be dragged and a press on the track moves it
 * @param {Function}                            [onHold]                   panel only: a long press on a touch screen, `({ label, value, min, max, step }) => void`
 * @param {string}                              [fontSize]                 the label's and the value's text size
 * @param {Object}                              [style]                    on the outer box; set `--kol-slider-track` or `--kol-slider-playhead` here
 * @param {string}                              [id]                       the track's id, so a label elsewhere reaches it (Field sets it); on `dual`, the low end's
 * @param {string}                              [aria-label]               its name, when there is no label
 * @param {Function}                            [onDragState]              `(on) => void`, a finger's drag starting and ending; on a touch screen the row takes the finger, slower the further it is off the track
 * @param {string}                              [className]                extra classes
 */
const Slider = ({
  label,
  min = 0,
  max = 100,
  value = 0,
  onChange,
  step = 1,
  size,
  disabled = false,
  formatValue,
  className = '',
  displayWidth = 6,
  readoutPreset,
  fontSize,
  defaultValue,
  readout,
  variant = 'minimal',
  value2,
  onChange2,
  label1,
  label2,
  playhead = null,
  onPlayheadChange,
  style,
  direction,
  height,
  onHold,
  stops,
  id,
  'aria-label': ariaLabel,
  onDragState,
}) => {
  const ownId = useId()
  const sliderId = id ?? ownId
  const readoutKind = readout ?? 'input'

  const handleChange = (e) => {
    if (onChange) {
      onChange(Number(e.target.value))
    }
  }

  const decimals = useMemo(() => {
    if (formatValue) return null
    if (!Number.isFinite(step)) return 0
    if (step >= 1) return 0
    const decimalPart = step.toString().split('.')[1]
    return decimalPart ? decimalPart.length : 2
  }, [formatValue, step])

  const fmt = useCallback(
    (v) => {
      if (formatValue) return String(formatValue(v))
      if (decimals && decimals > 0) return Number(v).toFixed(decimals)
      return String(Math.round(v))
    },
    [decimals, formatValue],
  )

  const displayValue = useMemo(() => fmt(value), [fmt, value])

  const [draft, setDraft]     = useState(displayValue)
  const [editing, setEditing] = useState(false)
  useEffect(() => { if (!editing) setDraft(displayValue) }, [displayValue, editing])

  const trackRef = useRef(null)
  const rangeRef = useRef(null)
  const touch = useRef(null)
  const [drag, setDrag] = useState(null)
  const live = useRef({})
  live.current = { value, min, max, step, onChange, onDragState }

  const onTouchDown = (e) => {
    if (e.pointerType !== 'touch' || touch.current || disabled || !onChange) return
    if (!window.matchMedia('(pointer: coarse)').matches || e.target.closest('button, input:not([type=range]), a')) return
    const input = rangeRef.current
    if (!input) return
    const r = input.getBoundingClientRect()
    if (e.clientX < r.left - 8 || e.clientX > r.right + 8) return
    const pad = parseFloat(getComputedStyle(input).paddingLeft) || 0
    const s = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, left: r.left + pad, width: r.width - 2 * pad, mid: r.top + r.height / 2, at: value, on: false }
    touch.current = s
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

  const seekTo = useCallback(
    (clientX) => {
      const el = trackRef.current
      if (!onPlayheadChange || !el) return
      const rect = el.getBoundingClientRect()
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width))
      onPlayheadChange(min + ratio * (max - min))
    },
    [min, max, onPlayheadChange],
  )

  const handlePlayheadDrag = useCallback(
    (e) => {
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
    },
    [onPlayheadChange, seekTo],
  )

  const skipCommit = useRef(false)
  const commit = () => {
    setEditing(false)
    if (skipCommit.current) { skipCommit.current = false; return }
    const parsed = parseFloat(String(draft).replace(',', '.'))
    if (!Number.isFinite(parsed) || onChange == null) {
      setDraft(displayValue)
      return
    }
    const clamped = Math.max(min, Math.min(max, parsed))
    onChange(clamped)
    setDraft(String(clamped))
  }

  const onKeyDown = (e) => {
    if (e.key === 'Enter')  { e.currentTarget.blur() }
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); setDraft(displayValue); setEditing(false); skipCommit.current = true; e.currentTarget.blur() }
    if ((e.key === 'ArrowUp' || e.key === 'ArrowDown') && onChange && !disabled) {
      e.preventDefault()
      const dec = String(step).split('.')[1]?.length ?? 0
      const by = (e.shiftKey ? 10 : 1) * (e.key === 'ArrowUp' ? step : -step)
      const next = Number(Math.min(max, Math.max(min, value + by)).toFixed(dec))
      onChange(next)
      setDraft(fmt(next))
      const el = e.currentTarget
      requestAnimationFrame(() => { if (document.activeElement === el) el.select() })
    }
  }

  const onAltReset = (e) => {
    if (!e.altKey || !onChange || disabled) return
    e.preventDefault()
    onChange(defaultValue ?? min)
  }

  if (variant === 'panel') {
    return <SliderPanel value={value} onChange={onChange} min={min} max={max} step={step} label={label} direction={direction} height={height} onHold={onHold} />
  }

  const labelEl = label && (
    <label htmlFor={sliderId} style={fontSize ? { fontSize } : undefined}>{label}</label>
  )
  const labelClass = `kol-helper-12 text-strong ${disabled ? 'opacity-50' : ''}`.trim()
  const row = ({ className: cls, style: st, onClick, children, ...more }) => {
    if (!label) return <div className={cls} style={st} onClick={onClick} {...more}>{children}</div>
    const outer = cls.split(/\s+/).filter((c) => !/^(control-slider|control-slider--input|shadow-none|h-7)$/.test(c)).join(' ')
    return (
      <LabeledControl horizontal label={labelEl} labelWidth="fit-content" labelClass={labelClass}
        className={`${/(^|\s)(hidden|block|flex|inline-flex|grid)(?=\s|$)/.test(outer) ? '' : 'inline-flex'} gap-x-3 ${outer}`} style={st} onClick={onClick} {...more}>
        <div className={`flex w-full ${cls.split(/\s+/).filter((c) => /^(control-slider|control-slider--input|shadow-none|h-7)$/.test(c)).join(' ')}`}>{children}</div>
      </LabeledControl>
    )
  }
  const valueBox = (text, sizes, cls = '') => (
    <span className={`kol-slider-value inline-grid shrink-0 whitespace-nowrap ${cls} ${disabled ? 'opacity-50' : ''}`} style={fontSize ? { fontSize } : undefined}>
      {sizes.map((t, i) => <span key={i} aria-hidden="true" className="invisible [grid-area:1/1]">{t}</span>)}
      <span className="[grid-area:1/1]">{text}</span>
    </span>
  )
  const ends = [fmt(min), fmt(max)]
  const column = ({ className: cls, style: st, onClick, children }) => (label
    ? <LabeledControl label={labelEl} labelClass={labelClass} className={cls} style={st} onClick={onClick}>{children}</LabeledControl>
    : <div className={cls} style={st} onClick={onClick}>{children}</div>)

  if (variant === 'dual') {
    const v1 = value ?? min
    const v2 = value2 ?? max
    const showLabels = !!(label1 || label2)
    const ratio = max > min ? (playhead - min) / (max - min) : 0
    return row({ className: `control-slider shadow-none ${className}`, style, children: <>
        <div className="flex-1">
          {showLabels && (
            <div
              className="kol-helper-12 text-meta flex items-center justify-between"
              style={{ marginBottom: '-2px' }}
            >
              <span>{label1 ?? fmt(v1)}</span>
              <span>{label2 ?? fmt(v2)}</span>
            </div>
          )}
          <div
            ref={trackRef}
            className="kol-slider-dual"
            style={onPlayheadChange ? { cursor: 'pointer' } : undefined}
            onPointerDown={(e) => { if (e.target === e.currentTarget) seekTo(e.clientX) }}
          >
            <div className="kol-slider-dual-rail" />
            <div className="kol-slider-dual-run" style={{ left: `calc(6px + (100% - 12px) * ${max > min ? (v1 - min) / (max - min) : 0})`, right: `calc(6px + (100% - 12px) * ${max > min ? 1 - (v2 - min) / (max - min) : 0})` }} />
            {playhead != null && max > min && (
              <div
                className="kol-slider-dual-playhead"
                style={{ left: `calc(6px + (100% - 12px) * ${ratio})` }}
                onPointerDown={handlePlayheadDrag}
              />
            )}
            <input
              type="range"
              id={id}
              min={min} max={max} step={step} value={v1}
              disabled={disabled}
              aria-label={label1 ?? 'In'}
              onChange={(e) => onChange?.(Math.min(Number(e.target.value), v2))}
              className="kol-slider-range"
              style={{ zIndex: 1 }}
            />
            <input
              type="range"
              min={min} max={max} step={step} value={v2}
              disabled={disabled}
              aria-label={label2 ?? 'Out'}
              onChange={(e) => onChange2?.(Math.max(Number(e.target.value), v1))}
              className="kol-slider-range"
              style={{ zIndex: 2 }}
            />
          </div>
        </div>
        {!showLabels && readoutKind !== 'none' && (
          valueBox(`${fmt(v1)} to ${fmt(v2)}`, ends.flatMap((a) => ends.map((b) => `${a} to ${b}`)))
        )}
      </> })
  }

  const vertical = direction === 'vertical'
  const scrub = variant === 'scrub'
  const length = vertical ? height ?? 96 : size

  const rangeInput = (
    <input
      ref={rangeRef}
      id={sliderId}
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={handleChange}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`${scrub ? 'kol-playback-scrub' : 'slider-black cursor-pointer disabled:cursor-default'} disabled:opacity-50 ${vertical ? '-rotate-90 flex-none' : length ? 'flex-none' : 'flex-1 w-full min-w-0'}`}
      style={{ '--p': `${Math.min(100, Math.max(0, ((value - min) / ((max - min) || 1)) * 100))}%`, ...(length && { width: length, ...(vertical && { touchAction: 'pan-x' }) }) }}
    />
  )
  const range = stops?.length > 0 && !vertical && !scrub ? (
    <span className={`relative flex items-center ${length ? 'flex-none' : 'min-w-0 flex-1'}`}>
      {rangeInput}
      {stops.map((v) => (
        <span key={v} data-slider-stop={v} className="pointer-events-none absolute top-[calc(50%+6px)] size-0.5 -translate-x-1/2 rounded-full bg-oq-64"
          style={{ left: `calc(var(--kol-slider-field-px, 0px) + 6px + (100% - 12px - 2 * var(--kol-slider-field-px, 0px)) * ${(v - min) / ((max - min) || 1)})` }} />
      ))}
    </span>
  ) : rangeInput

  const readoutNode = readoutKind === 'input' ? (
    <Input
      type="text"
      inputMode="decimal"
      variant="filled"
      size="xs"
      preset={readoutPreset}
      chars={displayWidth}
      value={draft}
      disabled={disabled}
      aria-label={ariaLabel}
      onFocus={(e) => { setEditing(true); e.target.select() }}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={commit}
      onKeyDown={onKeyDown}
      className="kol-slider-number"
    />
  ) : readoutKind === 'value' ? valueBox(displayValue, ends, vertical ? 'text-center' : '') : null

  if (vertical) {
    return column({ className: `inline-flex flex-col items-center gap-2 ${className}`, style, onClick: onAltReset, children: <>
        <div className="w-6 flex items-center justify-center" style={{ height: length }}>{range}</div>
        {readoutNode}
      </> })
  }

  const touchRow = scrub ? {} : {
    'data-slider-touch': '',
    'data-slider-drag': drag ? '' : undefined,
    'data-slider-speed': drag && drag.speed < 1 ? `${Math.round(drag.speed * 100)} %` : undefined,
    onPointerDown: onTouchDown,
  }
  return row({ className: `control-slider shadow-none ${readoutKind === 'input' ? 'control-slider--input' : ''} ${scrub ? 'h-7' : ''} ${className}`, style, onClick: onAltReset, ...touchRow, children: <>
      {range}
      {readoutNode}
    </> })
}

export default Slider
