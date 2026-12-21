import { useRef, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import ColorInputRow from '../molecules/ColorInputRow.jsx'
import MenuDropdown from '../molecules/MenuDropdown.jsx'
import LabeledControl from '../molecules/LabeledControl.jsx'
import TabsRow from '../molecules/TabsRow.jsx'
import { ModalDialog } from '../molecules/Modal.jsx'
import { Tooltip } from '../utilities/Popover.jsx'
import ColorPickerPopover from './ColorPickerPopover.jsx'
import {LabeledControlSection } from './SettingsPanel.jsx'

const WEIGHTS = [200, 300, 400, 500, 600, 700, 800].map((w) => ({ value: w, label: String(w) }))
const ALIGN = [['left', 'text-align-left', 'Left'], ['center', 'text-align-center', 'Centre'], ['right', 'text-align-right', 'Right']]
const kind = (value, icon, name) => ({ value, label: <Tooltip label={name}><span role="img" aria-label={name} className="flex" data-bg-kind-icon={value}><IconLoader name={icon} size={16} /></span></Tooltip> })
const KINDS = [kind('solid', 'paint-bucket', 'Solid'), kind('gradient', 'paint-gradient', 'Gradient'), kind('image', 'paint-image', 'Image')]
const WHITE = 'var(--kol-color-white)'
const num = (raw) => { const n = parseFloat(raw); return Number.isFinite(n) ? n : null }
const hexOf = (engine, c) => { const h = engine.resolveColor(c); return typeof h === 'string' && h.startsWith('#') ? h.slice(0, 7).toUpperCase() : null }
const toHex = (v) => `#${String(v).replace('#', '').slice(0, 6).toUpperCase()}`
const colourName = (engine, c) => {
  if (engine.GREYS[c]) return `Grey ${c.slice(11, -1)}`
  if (c === engine.BLACK) return 'Black'
  if (c === WHITE) return 'White'
  return hexOf(engine, c)?.slice(1) ?? String(c)
}

const Act = ({ className = '', icon, label, ...props }) => <Button iconOnly={icon} aria-label={label} {...props} className={`size-4! rounded-xs ${className}`} />
function Field({ value, onCommit, lead, icon, trailing, ...rest }) {
  const unit = typeof trailing === 'string'
  const glued = unit && value !== '' && value != null
  return (
    <Input size="xs" prefix={lead} iconLeft={icon} {...(glued ? {} : unit ? { suffix: trailing } : { slotRight: trailing })}
      value={glued ? `${value}${trailing}` : value} onCommit={(text) => { const n = num(text); if (n != null) onCommit?.(n) }}
      className="w-full" hug {...rest} />
  )
}
const Pick = ({ label, set, value, onChange }) => (
  <TabsRow variant="track" choice ariaLabel={label} className="w-full" value={value} onChange={onChange}
    tabs={set.map(([v, icon, word]) => ({ value: v, label: <><IconLoader name={icon} size={16} /><span className="sr-only">{word}</span></> }))} />
)

function Colour({ engine, label, value, onChange, clearable = false }) {
  const hex = hexOf(engine, value)
  return (
    <div className="min-w-0 flex-1">
      <ColorInputRow joined picker={ColorPickerPopover} clearable={clearable} label={label} value={hex} resolved={hex} opacity={null}
        onChange={(v) => onChange(v ? toHex(v) : undefined)} />
    </div>
  )
}
const ColourRow = ({ label, ...rest }) => <LabeledControl horizontal label={label}><Colour label={label} {...rest} /></LabeledControl>

function ColourDropdown({ engine, label, value, deck, onChange }) {
  const at = useRef(null)
  const [custom, setCustom] = useState(false)
  const values = [...Object.keys(engine.GREYS), engine.BLACK, WHITE]
  for (const c of [value, ...engine.deckColors(deck)]) if (c && !values.some((v) => v === c || hexOf(engine, v) === hexOf(engine, c))) values.push(c)
  const swatch = (c) => <span aria-hidden className="size-3 shrink-0 rounded-[var(--kol-radius-2)]" style={{ background: engine.resolveColor(c) }} />
  const options = [...values.map((c) => ({ value: c, label: <span className="flex min-w-0 items-center gap-2">{swatch(c)}<span className="truncate">{colourName(engine, c)}</span></span> })), { value: '__custom', label: 'Custom…' }]
  return (
    <span ref={at} className="flex min-w-0 flex-1">
      <MenuDropdown fused={false} ariaLabel={label} className="min-w-0 flex-1" options={options} value={value} data-bg-colour
        onChange={(v) => (v === '__custom' ? setCustom(true) : onChange(v))} />
      <ColorPickerPopover variant="panel" anchor={at} open={custom} onClose={() => setCustom(false)} placement="bottom-start" color={hexOf(engine, value)}
        onChange={({ value: v }) => v && onChange(toHex(v))} />
    </span>
  )
}

export default function DeckSections({ ed, engine }) {
  const { deck, slide, layers, setDoc, patchLayers, recolor, pickImage, openTemplate } = ed
  const doc = slide.doc
  const fonts = engine.fontsOf(deck)
  const fontLabel = (v) => engine.FONT_OPTIONS.find((o) => o.value === v)?.label ?? v
  const bg = engine.bgOf(doc.bg)
  const setBg = (b) => setDoc({ ...doc, bg: engine.bgString(b) })
  const one = layers.length === 1 ? layers[0] : null
  const set = (k) => (v) => patchLayers({ [k]: v })
  const ground = bg.kind === 'image' ? [] : bg.colors.map((c) => hexOf(engine, c)).filter(Boolean)
  const shown = layers.length ? engine.colorsOf(layers) : [...new Set([...ground, ...engine.colorsOf(doc.layers)])]
  const recolorSlide = (from, to) => setDoc({ ...engine.recolorLayers(doc, doc.layers.map((l) => l.id), from, to), bg: engine.bgString({ ...bg, colors: bg.colors.map((c) => (hexOf(engine, c) === from ? to : c)) }) })

  return (
    <>
      <LabeledControlSection variant="editor" label="Template style" end={<Act icon="settings-sliders" label="Edit template style" onClick={openTemplate} data-open-template />}>
        <button type="button" onClick={openTemplate} className="flex h-12 w-[206px] items-center gap-2 rounded-[var(--kol-radius-4)] border border-(--kol-ui-line) p-[7px] text-left hover:bg-(--kol-fg-04)" data-template-card>
          <span className="flex size-8 shrink-0 overflow-hidden rounded-[var(--kol-radius-2)]" data-deck-colours>
            {engine.deckColors(deck).slice(0, 3).map((c) => <Tooltip key={c} label={c} triggerClassName="flex h-full flex-1"><span className="h-full flex-1" style={{ background: c }} /></Tooltip>)}
          </span>
          <span className="flex min-w-0 flex-col text-[11px] leading-4 text-surface-on-primary">
            <span className="truncate" data-template-name>Custom style</span>
            <span className="truncate" data-deck-font>{fontLabel(fonts.sans)}, {fontLabel(fonts.mono)}</span>
          </span>
        </button>
      </LabeledControlSection>

      <LabeledControlSection variant="editor" label="Background" end={bg.kind === 'image' ? <Act icon="image" label="Replace image" onClick={() => pickImage((src) => setBg({ ...bg, src }))} /> : null}>
        <div className="mr-2 flex" data-bg-kind>
          <TabsRow variant="track" choice ariaLabel="Background" className="h-6 w-full p-0! [&>button]:px-0 [--kol-tabs-track-active:var(--kol-surface-secondary)] [&>.is-active]:shadow-[inset_0_0_0_1px_var(--kol-ui-line)]" tabs={KINDS} value={bg.kind}
            onChange={(k) => {
              const colors = k === 'gradient' ? [bg.colors[0], bg.colors[1] ?? bg.colors[0]] : [bg.colors[0]]
              if (k === 'image' && !bg.src) pickImage((src) => setBg({ kind: k, colors, src }))
              else setBg({ kind: k, colors, src: bg.src })
            }} />
        </div>
        {bg.colors.map((c, i) => (
          <div key={i} className="mr-2 flex" data-bg-colour-row>
            <ColourDropdown engine={engine} label={bg.kind === 'gradient' ? (i ? 'To' : 'From') : 'Colour'} value={c} deck={deck}
              onChange={(v) => v && setBg({ ...bg, colors: bg.colors.map((x, j) => (j === i ? v : x)) })} />
          </div>
        ))}
      </LabeledControlSection>

      {shown.length > 0 && (
        <LabeledControlSection variant="editor" label="Selection colours">
          {shown.map((c) => (
            <div key={c} className="flex" data-selection-colour={c}><Colour engine={engine} label="Selection colour" value={c} onChange={(v) => v && (layers.length ? recolor(c, v) : recolorSlide(c, v))} /></div>
          ))}
        </LabeledControlSection>
      )}

      {one?.type === 'text' && (
        <LabeledControlSection variant="editor" label="Text">
          <LabeledControl horizontal label="Font">
            <MenuDropdown fused={false} ariaLabel="Font" className="min-w-0 flex-1" options={engine.FONT_OPTIONS} value={one.font ?? 'sans'} onChange={set('font')} data-text-font />
          </LabeledControl>
          <LabeledControl horizontal label="Size"><Field aria-label="Size" value={String(one.size ?? '')} onCommit={(n) => n > 0 && set('size')(n)} data-text-size /></LabeledControl>
          <LabeledControl horizontal label="Weight">
            <MenuDropdown fused={false} ariaLabel="Weight" className="min-w-0 flex-1" options={WEIGHTS} value={one.weight ?? 400} onChange={(v) => set('weight')(Number(v))} />
          </LabeledControl>
          <LabeledControl horizontal label="Tracking">
            <Field aria-label="Tracking" trailing="em" value={String(parseFloat(one.tracking) || 0)} onCommit={(n) => set('tracking')(`${n}em`)} />
          </LabeledControl>
          <LabeledControl horizontal label="Line height"><Field aria-label="Line height" value={String(one.lineHeight ?? '')} onCommit={(n) => n > 0 && set('lineHeight')(n)} /></LabeledControl>
          <LabeledControl horizontal label="Case">
            <TabsRow variant="track" choice ariaLabel="Case" className="w-full" value={one.case ?? 'none'} onChange={set('case')} tabs={[{ value: 'none', label: 'Aa' }, { value: 'upper', label: 'AA' }]} />
          </LabeledControl>
          <LabeledControl horizontal label="Align"><Pick label="Align" set={ALIGN} value={one.align ?? 'left'} onChange={set('align')} /></LabeledControl>
        </LabeledControlSection>
      )}
      {one?.type === 'image' && (
        <LabeledControlSection variant="editor" label="Image">
          <LabeledControl horizontal label="Fit">
            <TabsRow variant="track" choice ariaLabel="Fit" className="w-full" value={one.fit ?? 'cover'} onChange={set('fit')} tabs={[{ value: 'cover', label: 'Cover' }, { value: 'contain', label: 'Contain' }]} />
          </LabeledControl>
        </LabeledControlSection>
      )}
      {one?.type === 'rule' && (
        <LabeledControlSection variant="editor" label="Shape">
          <ColourRow engine={engine} label="Colour" value={one.color} onChange={(v) => v && set('color')(v)} />
          <ColourRow engine={engine} label="Stroke" value={one.stroke} clearable onChange={set('stroke')} />
        </LabeledControlSection>
      )}
    </>
  )
}

export function TemplateWindow({ ed, engine, onClose }) {
  const { deck, setFont, recolorAll } = ed
  const fonts = engine.fontsOf(deck)
  return (
    <ModalDialog open onClose={onClose} title="Template style">
      <div data-window="template">
        <LabeledControlSection variant="editor" label="Fonts">
          {[['sans', 'Sans'], ['mono', 'Mono']].map(([k, label]) => (
            <LabeledControl key={k} horizontal label={label}>
              <MenuDropdown fused={false} ariaLabel={label} className="min-w-0 flex-1" options={engine.FONT_OPTIONS} value={fonts[k]} onChange={(v) => setFont(k, v)} data-template-font={k} />
            </LabeledControl>
          ))}
        </LabeledControlSection>
        <LabeledControlSection variant="editor" label="Colours">
          {engine.deckColors(deck).map((c) => <div key={c} className="flex" data-template-colour={c}><Colour engine={engine} label="Colour" value={c} onChange={(v) => v && recolorAll(c, v)} /></div>)}
        </LabeledControlSection>
      </div>
    </ModalDialog>
  )
}
