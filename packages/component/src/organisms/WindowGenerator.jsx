import { useLayoutEffect, useRef, useState } from 'react'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import ToggleSwitch from '../atoms/ToggleSwitch.jsx'
import ColorInputRow from '../molecules/ColorInputRow.jsx'
import Dropdown from '../molecules/Dropdown.jsx'
import LabeledControl from '../molecules/LabeledControl.jsx'
import Slider from '../molecules/Slider.jsx'
import TabsRow from '../molecules/TabsRow.jsx'
import { Tooltip } from '../utilities/Popover.jsx'
import { SettingsDisclosure } from './SettingsPanel.jsx'
import WindowFrame from './WindowFrame.jsx'

/* taxonomy-ok: organism — composes WindowFrame, the base controls and SettingsDisclosure */
/**
 * WindowGenerator — the generator window, from kol-fxr's `editor/shell/generate/GeneratorWindow.jsx` (kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 3.8): a tool's settings on WindowFrame. Header: the name and its kind, Expand, the style
 * and the preset; left the steps, one row per section with its state; middle the step's groups, its simple ones first and
 * the rest under one Advanced row; right the preview (a press or drag sets the centre, each light a handle), its caption,
 * the field map and the style's line; footer Live preview, Reset and Randomise, Cancel and Apply. It holds no settings:
 * the engine's tool, its definitions and its picture are the host's (kol-fxr's generate engine).
 *
 * @param {Object}   tool  the controls' binding: { id, valueOf(x), set(x) → (v), layersFor(x), run(act), mixed?(x) }
 * @param {string}   title  the tool's name; `kind` beside it; `dock` the rows the window opens beside
 * @param {Object[]} steps  the sections [{ key, label, state(params) }]; `step`, `onStep(key)`, `params`
 * @param {Object[]} groups  the step's simple groups [{ title, note, controls }]; `advanced` the rest; `advancedKey` keeps
 *                           the Advanced row's state per step while the app is open
 * @param {Function} [onExpand]  absent: no Expand; `canApply` enables it and Apply, `applyHint` is Apply's tooltip when not
 * @param {Object}   [style]  { value, options, onChange }; `preset` the same
 * @param {boolean}  live  `onLive(v)`, `onReset`, `onRandomise`, `onCancel`, `onApply`
 * @param {ReactNode} preview  the tool's picture; `ratio` the frame's aspect inside the square
 * @param {number[]} [centre]  [u, v] in the field's 0 to 1 units, `onCentre(u, v)`; `lights` [{ x, y, radius, intensity }]
 *                             (absent: no lights), `onLights(list)`
 * @param {string}   caption  under the preview; `fieldMap` { background, left, right }, `onFieldMap(u)`; `description`
 * @param {Function} [picker]  a colour control's popover (ColorInputRow's `picker`)
 * @param {string}   [mediaControl]  the picker control that takes From Media, `onFromMedia(x)`
 * @param {Function} [noParam]  (x) the tooltip of a control the engine has no setting for (its `bind` absent)
 */
const num = (s, fallback) => { const n = parseFloat(String(s).replace(',', '.')); return Number.isFinite(n) ? n : fallback }
/* a slider's number box: the definition's format, else the value at its step's decimals ("0.60", "4.0", "7") */
const fmt = (x) => x.format ?? ((v) => Number(v).toFixed(String(x.step ?? 1).split('.')[1]?.length ?? 0))
const r2 = (n) => Math.round(n * 100) / 100
const SECTION = 'text-[length:var(--kol-kolbox-text)] leading-[var(--kol-kolbox-text-lh)] tracking-[var(--kol-kolbox-text-ls)] font-[var(--kol-kolbox-title-weight,500)]'
const LABEL = 'text-[length:var(--kol-kolbox-text)] leading-[var(--kol-kolbox-text-lh)] tracking-[var(--kol-kolbox-text-ls)] font-[var(--kol-kolbox-label-weight,500)]'
const HELP = 'text-[11px] leading-[15px]'

/* a number box that writes on Enter or blur, an empty box writing nothing */
function CommitInput({ value, onCommit, lead, ...rest }) {
  return <Input variant="kolbox" prefix={lead} className="min-w-0 flex-1" value={String(value)} onCommit={(text) => { if (text !== '') onCommit(text) }} {...rest} />
}

function Control({ x, t, w }) {
  const value = t.valueOf(x)
  const set = x.bind ? t.set(x) : () => {}
  const aria = x.name
  switch (x.type) {
    case 'slider': return <Slider variant="kolbox" readout="input" aria-label={aria} value={Number(value)} min={x.min} max={x.max} step={x.step} formatValue={fmt(x)} onChange={set} className="w-full" />
    /* two handles: kolbox has no two-handled slider, so its two ends are two number boxes */
    case 'range': return (
      <div className="grid w-full grid-cols-2 gap-2">
        <CommitInput aria-label={`${aria} from`} value={(x.format ?? String)(value[0])} onCommit={(s) => set([Math.min(num(s, value[0]), value[1]), value[1]])} />
        <CommitInput aria-label={`${aria} to`} value={(x.format ?? String)(value[1])} onCommit={(s) => set([value[0], Math.max(num(s, value[1]), value[0])])} />
      </div>
    )
    case 'segmented': return <TabsRow variant="kolbox" tabs={x.options} value={value} onChange={set} className="w-full" />
    case 'select': return <Dropdown variant="kolbox" ariaLabel={aria} value={value} options={x.options} onChange={set} className="w-full" />
    case 'toggle': return <ToggleSwitch variant="kolbox" aria-label={aria} checked={!!value} onChange={set} />
    case 'point': {
      const clamp = (n) => Math.min(x.max ?? Infinity, Math.max(x.min ?? -Infinity, n))
      return (
        <div className="grid w-full grid-cols-2 gap-2">
          <CommitInput lead="X" aria-label={`${aria} X`} value={String(value[0])} onCommit={(s) => set([clamp(num(s, value[0])), value[1]])} />
          <CommitInput lead="Y" aria-label={`${aria} Y`} value={String(value[1])} onCommit={(s) => set([value[0], clamp(num(s, value[1]))])} />
        </div>
      )
    }
    case 'text': return <CommitInput aria-label={aria} value={value ?? ''} onCommit={set} />
    case 'color': return <ColorInputRow variant="kolbox" picker={w.picker} label={aria} value={value ?? ''} opacity={null} clearable={!x.def} onChange={set} />
    case 'lights': return <Lights value={value} onChange={set} />
    case 'picker': {
      const list = <Dropdown variant="kolbox" ariaLabel={aria} value={value ?? ''} options={[{ value: '', label: 'None' }, ...t.layersFor(x)]} onChange={set} className="w-full" />
      if (x.id !== w.mediaControl) return list
      return (
        <div className="flex w-full min-w-0 items-center gap-1">
          {list}
          <Tooltip variant="kolbox" label="From Media…"><Button variant="kolbox" iconOnly="image" aria-label="From Media" data-control="From Media" onClick={() => w.onFromMedia?.(x)} /></Tooltip>
        </div>
      )
    }
    case 'button': return <Button variant="kolbox" onClick={() => t.run(x.act)} className="w-full">{x.name}</Button>
    default: return null
  }
}

/* the Lights list: X, Y, Radius, Intensity per light, its remove, and "+ Add light" */
const LIGHT_COLS = 'grid grid-cols-[repeat(4,minmax(0,1fr))_var(--kol-kolbox-ctl)] items-center gap-x-2'
function Lights({ value = [], onChange }) {
  const set = (i, k, n) => onChange(value.map((l, j) => (j === i ? { ...l, [k]: n } : l)))
  const cell = (i, k, v, label) => <CommitInput aria-label={`Light ${i + 1} ${label}`} value={String(v)} onCommit={(s) => set(i, k, num(s, v))} />
  return (
    <div className="flex flex-col gap-1">
      <div className={`${LIGHT_COLS} pb-0.5`} aria-hidden>
        {['X', 'Y', 'Radius', 'Intensity'].map((h) => <span key={h} className={`${HELP} text-oq-64 uppercase`}>{h}</span>)}
        <span />
      </div>
      {value.map((l, i) => (
        <div key={i} className={LIGHT_COLS}>
          {cell(i, 'x', l.x, 'X')}{cell(i, 'y', l.y, 'Y')}{cell(i, 'radius', l.radius, 'radius')}{cell(i, 'intensity', l.intensity, 'intensity')}
          <Button variant="kolbox" iconOnly="trash" aria-label={`Delete light ${i + 1}`} onClick={() => onChange(value.filter((_, j) => j !== i))}/>
        </div>
      ))}
      <Button variant="kolbox" tone="ghost" className="self-start" onClick={() => onChange([...value, { x: 0.5, y: 0.5, radius: 0.3, intensity: 1 }])}>+ Add light</Button>
    </div>
  )
}

/* a control's cell; one the engine has no setting for is dimmed, out of reach, its tooltip saying why */
function Cell({ x, w, className = '', children }) {
  if (x.bind) return <div className={`min-w-0 ${className}`}>{children}</div>
  return (
    <div className={`min-w-0 ${className}`} data-no-param={x.name}>
      <Tooltip variant="kolbox" label={w.noParam?.(x)}>
        <div inert className="w-full opacity-40">{children}</div>
      </Tooltip>
    </div>
  )
}

/* a control's name, and Mixed beside it where the layers it was opened on hold different values */
const labelOf = (x, t) => (t.mixed?.(x) ? <>{x.name}<span className="ml-2 text-oq-64">Mixed</span></> : x.name)

/* one cell of the two-across grid: the label above the control; a toggle's beside it; Lights takes the row */
function Row({ x, t, w }) {
  const control = <Control x={x} t={t} w={w} />
  return (
    <Cell x={x} w={w} className={x.type === 'lights' ? 'col-span-2' : ''}>
      <div data-control={x.name}>
        {x.type === 'lights' ? control
          : x.type === 'toggle' ? <LabeledControl variant="kolbox" horizontal labelWidth={160} label={labelOf(x, t)}>{control}</LabeledControl>
            : <LabeledControl variant="kolbox" label={labelOf(x, t)}>{control}</LabeledControl>}
      </div>
    </Cell>
  )
}

/* the A to B table: its head, then a row per ramp of value A, the curve and value B */
const RAMP_COLS = 'grid w-full grid-cols-[minmax(0,87fr)_minmax(0,122fr)_minmax(0,87fr)] items-center gap-x-2'
function Ramps({ ramps, t, w }) {
  return (
    <div className="flex flex-col gap-1">
      <LabeledControl variant="kolbox" horizontal label="">
        <div className={RAMP_COLS} aria-hidden>
          {['Value A', 'Curve', 'Value B'].map((h) => <span key={h} className={`text-center ${HELP} text-oq-64 uppercase`}>{h}</span>)}
        </div>
      </LabeledControl>
      {ramps.map((x) => {
        const v = t.valueOf(x)
        const set = x.bind ? t.set(x) : () => {}
        const part = (k) => (n) => set({ ...v, [k]: n })
        return (
          <Cell key={x.id} x={x} w={w}>
            <div data-control={x.name}>
              <LabeledControl variant="kolbox" horizontal label={labelOf(x, t)}>
                <div className={RAMP_COLS}>
                  <CommitInput aria-label={`${x.name} value A`} value={String(v.a)} onCommit={(s) => part('a')(num(s, v.a))} />
                  <Dropdown variant="kolbox" ariaLabel={`${x.name} curve`} value={v.curve} options={x.curves ?? w.curves} onChange={part('curve')} className="w-full" />
                  <CommitInput aria-label={`${x.name} value B`} value={String(v.b)} onCommit={(s) => part('b')(num(s, v.b))} />
                </div>
              </LabeledControl>
            </div>
          </Cell>
        )
      })}
    </div>
  )
}

/* a group: the title with its note at the right, its rows two across, its ramps as one table after the grid; a hairline
   under every group but the last */
function Group({ g, t, w }) {
  const ramps = g.controls.filter((x) => x.type === 'ramp')
  const rest = g.controls.filter((x) => x.type !== 'ramp')
  const table = ramps.length > 0 && <Ramps ramps={ramps} t={t} w={w} />
  const grid = rest.length > 0 && <div className="grid grid-cols-2 gap-x-3 gap-y-2">{rest.map((x) => <Row key={x.id} x={x} t={t} w={w} />)}</div>
  return (
    <section className="mb-5 flex flex-col gap-4 border-b border-ui-line pb-6 last:mb-0 last:border-b-0 last:pb-0" data-group={g.title ?? ''}>
      {(g.title || g.note) && (
        <header className="flex items-baseline justify-between gap-4">
          {g.title && <h3 className={`${SECTION} text-surface-on-primary`}>{g.title}</h3>}
          {g.note && <span className={`${HELP} text-oq-64`}>{g.note}</span>}
        </header>
      )}
      {grid}{table && <div className={grid ? 'pt-3' : ''}>{table}</div>}
    </section>
  )
}

/* the preview: a press or drag sets the centre; with lights each is a handle, its middle moves it and its rim sets its
   radius. Read on the picture as drawn (the frame's aspect inside the square), in 0 to 1 units, to two places */
function PreviewPad({ preview, ratio = 1, centre, onCentre, lights: lightList, onLights }) {
  const box = useRef(null)
  const hasLights = Array.isArray(lightList)
  const lights = lightList ?? []
  const [size, setSize] = useState({ w: 0, h: 0 })
  useLayoutEffect(() => {
    const el = box.current
    if (!el) return undefined
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  /* the drawn picture inside the square (the preview is drawn `meet`) */
  const img = (() => {
    const { w, h } = size
    const iw = ratio >= 1 ? w : h * ratio, ih = ratio >= 1 ? w / ratio : h
    return { x: (w - iw) / 2, y: (h - ih) / 2, w: iw, h: ih }
  })()
  const at = (e) => { const r = box.current.getBoundingClientRect(); return { px: e.clientX - r.left, py: e.clientY - r.top } }
  const uv = ({ px, py }) => [r2((px - img.x) / img.w), r2((py - img.y) / img.h)]
  const down = (e) => {
    if (e.button !== 0 || (!centre && !hasLights) || !img.w) return
    const p0 = at(e)
    let drag = null
    lights.forEach((l, i) => {
      const lx = img.x + l.x * img.w, ly = img.y + l.y * img.h, rr = l.radius * img.h
      const d = Math.hypot(p0.px - lx, p0.py - ly)
      if (!drag && Math.abs(d - rr) <= 6 && rr > 12) drag = { i, kind: 'radius' }
      else if (!drag && d <= 10) drag = { i, kind: 'move', dx: l.x - (p0.px - img.x) / img.w, dy: l.y - (p0.py - img.y) / img.h }
    })
    if (!drag && !centre) return
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    const apply = (pt) => {
      if (!drag) return onCentre?.(...uv(pt))
      const list = lights.map((l) => ({ ...l }))
      const l = list[drag.i]
      if (drag.kind === 'move') { l.x = r2((pt.px - img.x) / img.w + drag.dx); l.y = r2((pt.py - img.y) / img.h + drag.dy) }
      else l.radius = Math.max(0.02, r2(Math.hypot(pt.px - (img.x + l.x * img.w), pt.py - (img.y + l.y * img.h)) / img.h))
      onLights?.(list)
    }
    apply(p0)
    const el = e.currentTarget
    const move = (ev) => apply(at(ev))
    const up = () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up) }
    el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up)
  }
  return (
    <div ref={box} onPointerDown={down} data-preview-pad
      className={`relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-[var(--kol-radius-4)] bg-surface-primary ${centre || hasLights ? 'cursor-crosshair' : ''}`}>
      {preview}
      {(centre || lights.length > 0) && img.w > 0 && (
        <svg aria-hidden className="pointer-events-none absolute inset-0 size-full overflow-visible">
          {hasLights ? lights.map((l, i) => (
            <g key={i} data-light-handle={i}>
              <circle cx={img.x + l.x * img.w} cy={img.y + l.y * img.h} r={Math.max(4, l.radius * img.h)} fill="none" stroke="var(--kol-accent-primary)" strokeWidth="1" strokeDasharray="3 3" />
              <circle cx={img.x + l.x * img.w} cy={img.y + l.y * img.h} r="4" fill="var(--kol-accent-primary)" />
            </g>
          )) : centre && (
            <g data-centre-handle>
              <circle cx={img.x + centre[0] * img.w} cy={img.y + centre[1] * img.h} r="5" fill="none" stroke="var(--kol-accent-primary)" strokeWidth="1.5" />
            </g>
          )}
        </svg>
      )}
    </div>
  )
}

/* the right column: Preview with its Live mark, the square, its caption and size; the field map; the style's line */
function Aside({ live, caption, fieldMap, onFieldMap, description, ...pad }) {
  /* the field map answers a click: the press along the strip sets the centre's X */
  const mapDown = (e) => {
    if (!onFieldMap) return
    const r = e.currentTarget.getBoundingClientRect()
    onFieldMap(r2((e.clientX - r.left) / r.width))
  }
  return (
    /* the engine's previews and field map paint with the KOL ink variables: here they read kolbox's */
    <div className="flex flex-col [--kol-fg-64:var(--kol-oq-64)] [--kol-fg-96:var(--kol-surface-on-primary)] [--kol-oq-16:var(--kol-ui-field)]" data-preview-column>
      <header className="flex items-baseline justify-between pb-4">
        <h3 className={`${SECTION} text-surface-on-primary`}>Preview</h3>
        <span className={`${HELP} text-oq-64`}>{live ? '●  Live' : '○  Paused'}</span>
      </header>
      <PreviewPad {...pad} />
      <div className="flex justify-between border-b border-ui-line pt-3 pb-5">
        <span className={`${HELP} text-oq-64`}>{caption}</span>
        <span className="font-mono text-[10px] leading-[14px] text-oq-64">512 × 512 px</span>
      </div>
      {fieldMap && (
        <div className="flex flex-col pt-4" data-field-map>
          <span className={`pb-2 ${HELP} text-oq-64 uppercase`}>Field map</span>
          <div className={`h-6.5 rounded-[var(--kol-radius-4)] bg-surface-primary ${onFieldMap ? 'cursor-crosshair' : ''}`} style={{ background: fieldMap.background }} role="img" aria-label={`Field map: ${fieldMap.left ?? ''}`} onPointerDown={mapDown} data-field-map-strip />
          <div className="flex justify-between gap-2 pt-2.5">
            <span className={`${LABEL} text-surface-on-primary`}>{fieldMap.left}</span>
            <span className={`${HELP} text-oq-64`}>{fieldMap.right}</span>
          </div>
        </div>
      )}
      {description && <p className={`pt-6 ${HELP} text-oq-64`} data-control="Description">{description}</p>}
      <p className={`pt-2 ${HELP} text-oq-64`}>Updates as you adjust settings.</p>
    </div>
  )
}

/* SIMPLE FIRST: a step shows its few main controls; the rest fold under one Advanced row, closed by default, its state
   kept per step while the app is open */
const ADVANCED = new Map()

export default function WindowGenerator({ tool, title, kind, dock, steps, step, onStep, params, groups = [], advanced = [], advancedKey,
  onExpand, canApply, applyHint, style, preset, live, onLive, onReset, onRandomise, onCancel, onApply,
  preview, ratio, centre, onCentre, lights, onLights, caption, fieldMap, onFieldMap, description,
  picker, mediaControl, onFromMedia, noParam, curves, ...rest }) {
  const [, redraw] = useState(0)
  const w = { picker, mediaControl, onFromMedia, noParam, curves }
  const advOpen = !!ADVANCED.get(advancedKey)
  const advCount = advanced.reduce((n, g) => n + g.controls.length, 0)
  return (
    <WindowFrame
      movable="generator"
      dock={dock}
      {...rest}
      onClose={onCancel}
      title={title}
      kind={kind}
      dataWindow="generator"
      tool={tool.id}
      steps={steps}
      step={step}
      onStep={onStep}
      params={params}
      bodyKey={step}
      aside={<Aside live={live} caption={caption} fieldMap={fieldMap} onFieldMap={onFieldMap} description={description}
        preview={preview} ratio={ratio} centre={centre} onCentre={onCentre} lights={lights} onLights={onLights} />}
      actions={(
        <div className="mr-1 flex items-center gap-3">
          {onExpand && (
            <Button variant="kolbox" tone="ghost" disabled={!canApply} data-control="Expand" onClick={onExpand}>Expand</Button>
          )}
          {style && (
            <LabeledControl variant="kolbox" horizontal labelWidth="auto" label="Style">
              <Dropdown variant="kolbox" ariaLabel="Style" data-control="Style" value={style.value} options={style.options} onChange={style.onChange} className="w-35" />
            </LabeledControl>
          )}
          {preset && (
            <LabeledControl variant="kolbox" horizontal labelWidth="auto" label="Preset">
              <Dropdown variant="kolbox" ariaLabel="Preset" data-control="Preset" value={preset.value} options={preset.options} onChange={preset.onChange} className="w-35" />
            </LabeledControl>
          )}
        </div>
      )}
      footer={(
        <>
          <LabeledControl variant="kolbox" horizontal label="Live preview"><ToggleSwitch variant="kolbox" aria-label="Live preview" checked={live} onChange={onLive} /></LabeledControl>
          <Button variant="kolbox" onClick={onReset}>Reset</Button>
          <Button variant="kolbox" onClick={onRandomise} data-control="Randomise">Randomise</Button>
          <span className="flex-1" />
          <Button variant="kolbox" onClick={onCancel}>Cancel</Button>
          <Tooltip variant="kolbox" label={canApply ? null : applyHint}>
            <Button variant="kolbox" tone="primary" disabled={!canApply} onClick={onApply}>Apply</Button>
          </Tooltip>
        </>
      )}
    >
      <div>{groups.map((g, i) => <Group key={`${step}-${i}`} g={g} t={tool} w={w} />)}</div>
      {advCount > 0 && (
        <section className={`flex flex-col gap-4 ${groups.length ? 'mt-5 border-t border-ui-line pt-5' : ''}`} data-group="Advanced">
          <SettingsDisclosure label="Advanced" note={`${advCount} more`} open={advOpen} onToggle={(v) => { ADVANCED.set(advancedKey, v); redraw((n) => n + 1) }}>
            <div className="flex flex-col">{advanced.map((g, i) => <Group key={`${step}-adv-${i}`} g={g} t={tool} w={w} />)}</div>
          </SettingsDisclosure>
        </section>
      )}
    </WindowFrame>
  )
}
