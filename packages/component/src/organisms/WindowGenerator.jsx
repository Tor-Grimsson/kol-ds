import { useState } from 'react'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import Switch from '../atoms/Switch.jsx'
import ColorInputRow from '../molecules/ColorInputRow.jsx'
import MenuDropdown from '../molecules/MenuDropdown.jsx'
import { Menu } from '../molecules/Menu.jsx'
import LabeledControl from '../molecules/LabeledControl.jsx'
import ControlGroup from '../molecules/ControlGroup.jsx'
import ControlSlider from '../molecules/ControlSlider.jsx'
import TabsRow from '../molecules/TabsRow.jsx'
import { Tooltip } from '../utilities/Popover.jsx'
import Collapsible from '../molecules/Collapsible.jsx'
import { LabeledControlSection } from './SettingsPanel.jsx'
import WindowFrame from './WindowFrame.jsx'

/* taxonomy-ok: organism, composes WindowFrame, the base controls and Collapsible */
/**
 * WindowGenerator: The generator window. the generator window, from kol-fxr's `editor/shell/generate/GeneratorWindow.jsx` (kol-ds-ui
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
 * @param {boolean}  [wide=false]  the preview is the window's big part and fills it, the settings a column beside it, the
 *                   window as tall as what it holds (WindowFrame's `wide`); `resizable` (a key) lets its edges size it
 * @param {ReactNode} [below]  under the preview's caption, such as a strip of kept results or a proof line
 * @param {string|null} [size='512 × 512 px']  the preview's size line; null leaves it out
 * @param {ReactNode} [fill]  wide only: under the step's groups, a part that grows to the settings column's foot, so the
 *                   column ends where the preview does (fxr plan 109 5.2)
 * Locks: a tool with `locked(x)` and `lock(x)` gives each slider's label a lock, which Randomise leaves alone (the host's)
 * @param {Object[]} [randomiseScopes]  [{ value, label }]: Randomise opens a menu of what it rolls, `onRandomise(value)`
 * Binding: a tool with `bindDot(x)` puts what it returns before each slider's name (the host's bind dot and its menu)
 */
const num = (s, fallback) => { const n = parseFloat(String(s).replace(',', '.')); return Number.isFinite(n) ? n : fallback }
const fmt = (x) => x.format ?? ((v) => Number(v).toFixed(String(x.step ?? 1).split('.')[1]?.length ?? 0))
const HELP = 'text-[11px] leading-[15px]'

function CommitInput({ value, onCommit, lead, ...rest }) {
  return <Input size="xs" prefix={lead} className="min-w-0 flex-1" value={String(value)} onCommit={(text) => { if (text !== '') onCommit(text) }} {...rest} />
}

/**
 * FieldRange: Two numbers, from and to.
 *
 * @param {number[]} value     `[from, to]`
 * @param {Function} onChange  `([from, to]) => void`; from never passes to
 * @param {string}   label     the fields' name, for a screen reader
 * @param {Function} [format]  `(number) => string`
 * @param {boolean}  [point]   the two are X and Y, each led by its letter and kept between `min` and `max`
 * @param {number}   [min]     with `point`: the least
 * @param {number}   [max]     with `point`: the most
 */
export function FieldRange({ value, onChange, label, format = String, point = false, min = -Infinity, max = Infinity }) {
  const [a, b] = value
  const clamp = (n) => Math.min(max, Math.max(min, n))
  return (
    <div className="grid w-full grid-cols-2 gap-2">
      <CommitInput lead={point ? 'X' : undefined} aria-label={`${label} ${point ? 'X' : 'from'}`} value={format(a)} onCommit={(s) => onChange([point ? clamp(num(s, a)) : Math.min(num(s, a), b), b])} />
      <CommitInput lead={point ? 'Y' : undefined} aria-label={`${label} ${point ? 'Y' : 'to'}`} value={format(b)} onCommit={(s) => onChange([a, point ? clamp(num(s, b)) : Math.max(num(s, b), a)])} />
    </div>
  )
}

function Control({ x, t, w }) {
  const value = t.valueOf(x)
  const set = x.bind ? t.set(x) : () => {}
  const aria = x.name
  switch (x.type) {
    case 'slider': return <ControlGroup aria-label={aria} value={Number(value)} min={x.min} max={x.max} step={x.step} formatValue={fmt(x)} onChange={set} className="w-full"><ControlSlider /></ControlGroup>
    case 'range': return <FieldRange label={aria} value={value} onChange={set} format={x.format} />
    case 'segmented': return <TabsRow variant="track" tabs={x.options} value={value} onChange={set} className="w-full" />
    case 'select': return <MenuDropdown fused={false} ariaLabel={aria} value={value} options={x.options} onChange={set} className="w-full" />
    case 'toggle': return <Switch variant="bare" aria-label={aria} checked={!!value} onChange={set} />
    case 'point': return <FieldRange point label={aria} value={value} onChange={set} min={x.min} max={x.max} />
    case 'text': return <CommitInput aria-label={aria} value={value ?? ''} onCommit={set} />
    case 'color': return <ColorInputRow variant="joined" picker={w.picker} label={aria} value={value ?? ''} opacity={null} clearable={!x.def} onChange={set} />
    case 'lights': return <Lights value={value} onChange={set} />
    case 'picker': {
      const list = <MenuDropdown fused={false} ariaLabel={aria} value={value ?? ''} options={[{ value: '', label: 'None' }, ...t.layersFor(x)]} onChange={set} className="w-full" />
      if (x.id !== w.mediaControl) return list
      return (
        <div className="flex w-full min-w-0 items-center gap-1">
          {list}
          <Tooltip label="From Media…"><Button iconOnly="image" aria-label="From Media" data-control="From Media" onClick={() => w.onFromMedia?.(x)} /></Tooltip>
        </div>
      )
    }
    case 'button': return <Button onClick={() => t.run(x.act)} className="w-full">{x.name}</Button>
    default: return null
  }
}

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
          <Button iconOnly="trash" aria-label={`Delete light ${i + 1}`} onClick={() => onChange(value.filter((_, j) => j !== i))}/>
        </div>
      ))}
      <Button variant="ghost" className="self-start" onClick={() => onChange([...value, { x: 0.5, y: 0.5, radius: 0.3, intensity: 1 }])}>+ Add light</Button>
    </div>
  )
}

function Cell({ x, w, className = '', children }) {
  if (x.bind) return <div className={`min-w-0 ${className}`}>{children}</div>
  return (
    <div className={`min-w-0 ${className}`} data-no-param={x.name}>
      <Tooltip label={w.noParam?.(x)}>
        <div inert className="w-full opacity-40">{children}</div>
      </Tooltip>
    </div>
  )
}

const LockBtn = ({ x, t }) => {
  const on = !!t.locked?.(x)
  return (
    <Tooltip label={on ? `Randomise leaves ${x.name} alone` : `Lock ${x.name} from Randomise`}>
      <Button variant="ghost" size="xs" iconOnly={on ? 'lock' : 'unlock'} iconSize={12} aria-label={`Lock ${x.name}`} aria-pressed={on} data-lock={x.bind}
        className={`size-4! ${on ? '' : 'opacity-40 hover:opacity-100'}`} onClick={() => t.lock(x)} />
    </Tooltip>
  )
}
const labelOf = (x, t) => {
  const name = t.mixed?.(x) ? <>{x.name}<span className="ml-2 text-oq-64">Mixed</span></> : x.name
  const slider = x.bind && x.type === 'slider'
  const dot = slider && t.bindDot?.(x)
  return slider && (t.lock || dot) ? <span className="flex items-center gap-1">{dot}{name}{t.lock && <LockBtn x={x} t={t} />}</span> : name
}

function Row({ x, t, w }) {
  const control = <Control x={x} t={t} w={w} />
  return (
    <Cell x={x} w={w} className={x.type === 'lights' ? 'col-span-2' : ''}>
      <div data-control={x.name}>
        {x.type === 'lights' ? control
          : x.type === 'toggle' ? <LabeledControl horizontal labelWidth={w.wide ? 'auto' : 160} className={w.wide ? 'justify-between' : ''} label={labelOf(x, t)}>{control}</LabeledControl>
            : <LabeledControl label={labelOf(x, t)}>{control}</LabeledControl>}
      </div>
    </Cell>
  )
}

const RAMP_COLS = 'grid w-full grid-cols-[minmax(0,87fr)_minmax(0,122fr)_minmax(0,87fr)] items-center gap-x-2'
function Ramps({ ramps, t, w }) {
  return (
    <div className="flex flex-col gap-1">
      <LabeledControl horizontal label="">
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
              <LabeledControl horizontal label={labelOf(x, t)}>
                <div className={RAMP_COLS}>
                  <CommitInput aria-label={`${x.name} value A`} value={String(v.a)} onCommit={(s) => part('a')(num(s, v.a))} />
                  <MenuDropdown fused={false} ariaLabel={`${x.name} curve`} value={v.curve} options={x.curves ?? w.curves} onChange={part('curve')} className="w-full" />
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

function Group({ g, t, w }) {
  const ramps = g.controls.filter((x) => x.type === 'ramp')
  const rest = g.controls.filter((x) => x.type !== 'ramp')
  const table = ramps.length > 0 && <Ramps ramps={ramps} t={t} w={w} />
  const grid = rest.length > 0 && <div className="grid grid-cols-2 gap-x-3 gap-y-2">{rest.map((x) => <Row key={x.id} x={x} t={t} w={w} />)}</div>
  return (
    <LabeledControlSection variant="window" label={g.title} end={g.note}>
      {grid}{table && <div className={grid ? 'pt-3' : ''}>{table}</div>}
    </LabeledControlSection>
  )
}

const ADVANCED = new Map()

export default function WindowGenerator({ tool, title, kind, dock, steps, step, onStep, params, groups = [], advanced = [], advancedKey,
  onExpand, canApply, applyHint, style, preset, live, onLive, onReset, onRandomise, onCancel, onApply,
  preview, ratio = 1, centre, onCentre, lights, onLights, caption, fieldMap, onFieldMap, description,
  picker, mediaControl, onFromMedia, noParam, curves, wide = false, below, size = '512 × 512 px', fill, randomiseScopes, ...rest }) {
  const [, redraw] = useState(0)
  const w = { picker, mediaControl, onFromMedia, noParam, curves, wide }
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
      wide={wide}
      output={{
        title: 'Preview', live: !!live, children: preview, pictureRatio: ratio, caption, size,
        points: lights ?? (centre ? [{ x: centre[0], y: centre[1] }] : undefined),
        onPoints: lights ? onLights : undefined, onPlace: centre ? onCentre : undefined, below,
        strip: fieldMap && { label: 'Field map', ...fieldMap, onPick: onFieldMap },
        notes: [description, 'Updates as you adjust settings.'],
      }}
      actions={(
        <div className="mr-1 flex items-center gap-3">
          {onExpand && (
            <Button variant="ghost" disabled={!canApply} data-control="Expand" onClick={onExpand}>Expand</Button>
          )}
          {style && (
            <LabeledControl horizontal labelWidth="auto" label="Style">
              <MenuDropdown fused={false} ariaLabel="Style" data-control="Style" value={style.value} options={style.options} onChange={style.onChange} className="w-35" />
            </LabeledControl>
          )}
          {preset && (
            <LabeledControl horizontal labelWidth="auto" label="Preset">
              <MenuDropdown fused={false} ariaLabel="Preset" data-control="Preset" value={preset.value} options={preset.options} onChange={preset.onChange} className="w-35" />
            </LabeledControl>
          )}
        </div>
      )}
      footer={(
        <>
          <LabeledControl horizontal label="Live preview"><Switch variant="bare" aria-label="Live preview" checked={live} onChange={onLive} /></LabeledControl>
          <Button onClick={onReset}>Reset</Button>
          {randomiseScopes?.length
            ? <Menu align="start" aria-label="Randomise" items={randomiseScopes.map((o) => ({ label: o.label, onClick: () => onRandomise(o.value) }))}
                trigger={({ open, props }) => <Button aria-expanded={open} data-control="Randomise" iconRight="chevron-down" {...props}>Randomise</Button>} />
            : <Button onClick={onRandomise} data-control="Randomise">Randomise</Button>}
          <span className="flex-1" />
          <Button onClick={onCancel}>Cancel</Button>
          <Tooltip label={canApply ? null : applyHint}>
            <Button variant="accent" disabled={!canApply} onClick={onApply}>Apply</Button>
          </Tooltip>
        </>
      )}
    >
      <div>{groups.map((g, i) => <Group key={`${step}-${i}`} g={g} t={tool} w={w} />)}</div>
      {wide && fill && <div className="mt-5 flex min-h-0 flex-1 flex-col border-t border-ui-line pt-5" data-fill>{fill}</div>}
      {advCount > 0 && (
        <LabeledControlSection variant="window" className={groups.length ? 'mt-5 border-t pt-5' : ''} data-group="Advanced">
          <Collapsible size="sm" label="Advanced" note={`${advCount} more`} open={advOpen} onToggle={(v) => { ADVANCED.set(advancedKey, v); redraw((n) => n + 1) }}>
            <div className="flex flex-col">{advanced.map((g, i) => <Group key={`${step}-adv-${i}`} g={g} t={tool} w={w} />)}</div>
          </Collapsible>
        </LabeledControlSection>
      )}
    </WindowFrame>
  )
}
