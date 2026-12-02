import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import Input from '../atoms/Input.jsx'
import SliderPanel from './SliderPanel.jsx'
import LabeledControl from './LabeledControl.jsx'

/**
 * Slider — range slider with label and a value readout. The LINEAR VARIANT of
 * Knob (molecules/Knob.jsx): both implement the shared value-control
 * contract — `value` / `min` / `max` / `step` / `onChange(next: number)` /
 * `label` / `size` / `disabled` / `formatValue` / `defaultValue`.
 * Controlled; onChange always fires with the plain number.
 *
 * One bare inline row: label · track · readout. (Bordered `default` and chip
 * `subtle` variants retired 2026-07-08 — minimal is the only single slider.)
 *
 * Track color is `--kol-slider-track`. Set it per-instance via
 * `style={{ '--kol-slider-track': '…' }}` on this component, or from ANY
 * ancestor — `.slider-black` reads it as a fallback rather than declaring it,
 * so it inherits (SliderTrackVariableNotForwarded, kol-mirror 2026-08-30: both
 * routes were documented and neither was wired, so consumers were reaching into
 * `.slider-black` by specificity from their own stylesheets).
 * `--kol-slider-playhead` works the same way on the dual rail.
 * The minimal track reads the shared track tokens (`--kol-track-h` · `-r` · `-bg` · `-run`, kol-theme
 * `.kol-track`, 2026-11-07) — ProgressBar draws the same track from them.
 *
 * DUAL + PLAYHEAD (SliderDualThumbAndPlayhead, kol-mirror 2026-08-30):
 * `variant="dual"` stacks two native ranges on one rail for an in/out pair,
 * with an optional draggable playhead. Built because mirror was maintaining a
 * verbatim copy of this component's CSS at 10 call sites to get it — 8 of which
 * needed nothing else. The clamp lives HERE, not in the consumer: an in-thumb
 * that can cross its out-thumb is a bug every caller would re-fix.
 *
 * @param {Object} props
 * @param {string} props.label - Slider label text
 * @param {number} props.min - Minimum value (default: 0)
 * @param {number} props.max - Maximum value (default: 100)
 * @param {number} props.value - Controlled value within min–max
 * @param {Function} props.onChange - (next: number) => void change handler
 * @param {number} props.step - Slider step increment (default: 1)
 * @param {number} props.size - Track length in px (mirrors Knob's dial px size); unset = fluid flex-1 track
 * @param {boolean} props.disabled - Disables track + readout and dims the control (default: false)
 * @param {Function} props.formatValue - Optional formatter for displayed value; Knob's default readout is `${value}%`
 * @param {string} props.className - Additional wrapper classes
 * @param {number} props.displayWidth - Width of the value readout, in characters (default: 6)
 * @param {'rail'} props.readoutPreset - the readout Input's `preset` (2026-10-25): `rail` takes the chip to 8 at the sides, a rail row's digits
 * @param {string} props.fontSize - Font size for label/value (e.g., '11px')
 * @param {Object} props.style - forwarded to the wrapper; the seam for `--kol-slider-track` / `--kol-slider-playhead`
 * @param {number} props.defaultValue - alt-click the control resets to this (falls back to `min`). Same contract on Knob
 * @param {'input'|'value'|'none'} props.readout - `input` (default) an editable Input · `value` a plain right-aligned span, Knob's own display-only readout · `none`.
 * @param {'minimal'|'dual'|'scrub'|'panel'} props.variant - `dual` = two thumbs on one rail; `scrub` = a media scrubber: the thin track with the 4 × 28 pill knob (`.kol-playback-scrub`; `PlaybackBar`'s, 2026-10-02); `panel` = the rack slider (was kol-hardware `Fader`, merged 2026-10-01): a drawn 2px track for a hardware panel; takes `value`, `onChange`, `min`, `max`, `step` and `label` plus `onHold`. `kolbox` and `folio` are accepted and draw `minimal` with the `value` readout by default (plan-2026-11-29-one-set-fold W2 run 2): ONE SLIDER, ITS LOOK THE THEME'S, the row's gap, the range's hit height and field, the run, the readout's width, padding and type are `--kol-slider-*` (kol-theme, Slider); the default theme leaves them unset, `data-theme-variant="kolbox"` sets kolbox's (the 2px oq-24 track with the run in the ink, a 16 range, the value mono 12 / 16 40 wide; with the `input` readout the track in an oq-16 field and the number 2 apart, at least 48). The old branches are in `_tmp/2026-11-29-one-set-fold/`
 * @param {number[]} props.stops - values marked on the track, a 2 mark each under the thumb's centre (a variable font's named weights); every horizontal slider's since W2 run 2
 * @param {'horizontal'|'vertical'} props.direction - `vertical` stands the track upright at `height`, label above and readout below (2026-10-02 — the volume ranges were hand-drawn for want of it). On `panel`, horizontal takes the row and shows a readout
 * @param {number} props.height - vertical only — the track's length in px (default 96; panel 60)
 * @param {string} props['aria-label'] - names the range when there is no visible `label`
 * @param {Function} props.onHold - panel only — touch hold, 500ms: `({ label, value, min, max, step }) => void`; the holder opens its sheet
 * @param {number} props.value2 - dual only — the out value
 * @param {Function} props.onChange2 - dual only — (next: number) => void for the out thumb
 * @param {string} props.label1 - dual only — replaces the formatted in value above the rail
 * @param {string} props.label2 - dual only — replaces the formatted out value
 * @param {number|null} props.playhead - dual only — marker position in min…max; null renders nothing and attaches no listeners
 * @param {Function} props.onPlayheadChange - dual only — (next: number) => void; omit and the marker is not draggable and the rail does not seek
 */
/* the old theme words in `variant`: accepted, drawn as the minimal slider with their old default readout, `value`
   (plan-2026-11-29-one-set-fold W2 run 2, on the retirement ledger) */
const THEME_WORDS = ['kolbox', 'folio']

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
  accent,
  'aria-label': ariaLabel,
}) => {
  /* Label ↔ input pairing — the <label> is a sibling of the range input, so
   * without an htmlFor/id pair the visible label confers no accessible name. */
  const sliderId = useId()
  const themeWord = THEME_WORDS.includes(variant)
  if (themeWord) variant = 'minimal'
  const readoutKind = readout ?? (themeWord ? 'value' : 'input')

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

  /* Editable readout — local string state lets the user type intermediate
   * values (e.g. "-" while entering a negative) without clamping mid-keystroke.
   * Commits on blur / Enter; reverts to current value on Escape. */
  const [draft, setDraft]     = useState(displayValue)
  const [editing, setEditing] = useState(false)
  useEffect(() => { if (!editing) setDraft(displayValue) }, [displayValue, editing])

  /* EVERY hook runs before the dual branch returns. The prior art in kol-mirror
   * called useMemo *after* its early return, so hook order changed with the
   * variant — it survived only because no call site switched variant at
   * runtime. Not carried. */
  const trackRef = useRef(null)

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
    /* parseFloat, so a formatted value typed back (`45°`, `0,5`) still reads; an empty field reverts */
    const parsed = parseFloat(String(draft).replace(',', '.'))
    if (!Number.isFinite(parsed) || onChange == null) {
      setDraft(displayValue)
      return
    }
    const clamped = Math.max(min, Math.min(max, parsed))
    onChange(clamped)
    setDraft(String(clamped))
  }

  /* the readout's keys, every slider's (kolbox's, adopted in W2 run 2): Enter commits, Escape puts back the value from
   * before the edit and leaves the field, ArrowUp and ArrowDown move it one `step` (Shift ten) and commit at once */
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

  /* alt-click anywhere on the control resets — Knob carries the same
   * gesture, so a reset that worked on the knob and not the fader would be the
   * shared value-control contract splitting again. */
  const onAltReset = (e) => {
    if (!e.altKey || !onChange || disabled) return
    e.preventDefault()
    onChange(defaultValue ?? min)
  }

  if (variant === 'panel') {
    return <SliderPanel value={value} onChange={onChange} min={min} max={max} step={step} label={label} direction={direction} height={height} onHold={onHold} />
  }

  /* A NAMED SLIDER IS A LabeledControl (plan-2026-11-12-float-rails-figma W12.1, the law: every label beside a control
   * is one): the label slot carries the slider's own label look (kol-helper-12 at fg-80, hugging), the control slot the
   * `.control-slider` row (track and readout) exactly as it drew before. Unlabelled, the row is the whole slider. Called as functions, never as components: a component defined in render
   * remounts the range on every value and drops the drag. */
  const labelEl = label && (
    <label htmlFor={sliderId} style={fontSize ? { fontSize } : undefined}>{label}</label>
  )
  const labelClass = `kol-helper-12 text-fg-80 ${disabled ? 'opacity-50' : ''}`.trim()
  const row = ({ className: cls, style: st, onClick, children }) => {
    if (!label) return <div data-accent={accent === 'secondary' ? accent : undefined} className={cls} style={st} onClick={onClick}>{children}</div>
    const outer = cls.split(/\s+/).filter((c) => !/^(control-slider|control-slider--input|shadow-none|h-7)$/.test(c)).join(' ')
    return (
      <LabeledControl data-accent={accent === 'secondary' ? accent : undefined} horizontal label={labelEl} labelWidth="fit-content" labelClass={labelClass}
        className={`${/(^|\s)(hidden|block|flex|inline-flex|grid)(?=\s|$)/.test(outer) ? '' : 'inline-flex'} ${outer}`} style={st} onClick={onClick}>
        <div className={`flex w-full ${cls.split(/\s+/).filter((c) => /^(control-slider|control-slider--input|shadow-none|h-7)$/.test(c)).join(' ')}`}>{children}</div>
      </LabeledControl>
    )
  }
  const column = ({ className: cls, style: st, onClick, children }) => (label
    ? <LabeledControl data-accent={accent === 'secondary' ? accent : undefined} label={labelEl} labelClass={labelClass} className={cls} style={st} onClick={onClick}>{children}</LabeledControl>
    : <div data-accent={accent === 'secondary' ? accent : undefined} className={cls} style={st} onClick={onClick}>{children}</div>)

  if (variant === 'dual') {
    const v1 = value ?? min
    const v2 = value2 ?? max
    /* an empty label is no label: `label1="" label2=""` (SettingsRange, RailSettings) drew an empty 16px row that pushed the rail low */
    const showLabels = !!(label1 || label2)
    const ratio = max > min ? (playhead - min) / (max - min) : 0
    return row({ className: `control-slider shadow-none ${className}`, style, children: <>
        <div className="flex-1">
          {showLabels && (
            <div
              className="kol-helper-12 text-fg-32 flex items-center justify-between"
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
            /* the whole rail seeks, not just the marker — hunting a 3px target
             * to scrub is the thing that makes a playhead feel broken */
            onPointerDown={(e) => { if (e.target === e.currentTarget) seekTo(e.clientX) }}
          >
            <div className="kol-slider-dual-rail" />
            {playhead != null && max > min && (
              <div
                className="kol-slider-dual-playhead"
                /* half a thumb in from each end, so the marker lines up with
                 * where a thumb CENTRE can actually reach */
                style={{ left: `calc(6px + (100% - 12px) * ${ratio})` }}
                onPointerDown={handlePlayheadDrag}
              />
            )}
            <input
              type="range"
              min={min} max={max} step={step} value={v1}
              disabled={disabled}
              aria-label={label1 ?? 'In'}
              onChange={(e) => onChange?.(Math.min(Number(e.target.value), v2))}
              className="kol-slider-range kol-slider-range--in"
              style={{ zIndex: 1 }}
            />
            <input
              type="range"
              min={min} max={max} step={step} value={v2}
              disabled={disabled}
              aria-label={label2 ?? 'Out'}
              onChange={(e) => onChange2?.(Math.max(Number(e.target.value), v1))}
              className="kol-slider-range kol-slider-range--out"
              style={{ zIndex: 2 }}
            />
          </div>
        </div>
      </> })
  }

  const vertical = direction === 'vertical'
  const scrub = variant === 'scrub'
  const length = vertical ? height ?? 96 : size

  const rangeInput = (
    <input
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
      /* upright, the drag is vertical — so the page's pan is the horizontal one. `--p` is the run's end, for a theme
       * that draws the run (`--kol-slider-run`; kolbox the ink) */
      style={{ '--p': `${Math.min(100, Math.max(0, ((value - min) / ((max - min) || 1)) * 100))}%`, ...(length && { width: length, ...(vertical && { touchAction: 'pan-x' }) }) }}
    />
  )
  /* a stop (kolbox's, every slider's since W2 run 2): a 2 mark on the track under the thumb's centre at that value (the
     thumb is 12, so its centre runs 6 in from each end of the track, which sits `--kol-slider-field-px` in) */
  const range = stops?.length > 0 && !vertical && !scrub ? (
    <span className={`relative flex items-center ${length ? 'flex-none' : 'min-w-0 flex-1'}`}>
      {rangeInput}
      {stops.map((v) => (
        <span key={v} data-slider-stop={v} className="pointer-events-none absolute top-1/2 size-0.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-oq-64"
          style={{ left: `calc(var(--kol-slider-field-px, 0px) + 6px + (100% - 12px - 2 * var(--kol-slider-field-px, 0px)) * ${(v - min) / ((max - min) || 1)})` }} />
      ))}
    </span>
  ) : rangeInput

  const readoutNode = readoutKind === 'input' ? (
    <Input
      type="text"
      inputMode="decimal"
      variant="filled"
      size="sm"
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
  ) : readoutKind === 'value' ? (
    /* `value` is Knob's readout, not a second design — a mixer running
     * ~23 faders in a 24px row cannot afford an input chip on every one, and
     * that is why the easy call sites could not move. */
    <span
      className={`kol-slider-value shrink-0 ${disabled ? 'opacity-50' : ''}`}
      style={fontSize ? { fontSize } : undefined}
    >
      {displayValue}
    </span>
  ) : null

  if (vertical) {
    return column({ className: `inline-flex flex-col items-center gap-2 ${className}`, style, onClick: onAltReset, children: <>
        {/* a native range turned upright: the box is the track's length tall, the input that long */}
        <div className="w-6 flex items-center justify-center" style={{ height: length }}>{range}</div>
        {readoutNode}
      </> })
  }

  return row({ className: `control-slider shadow-none ${readoutKind === 'input' ? 'control-slider--input' : ''} ${scrub ? 'h-7' : ''} ${className}`, style, onClick: onAltReset, children: <>
      {range}
      {readoutNode}
    </> })
}

export default Slider
