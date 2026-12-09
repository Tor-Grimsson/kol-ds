import { useEffect, useMemo, useRef, useState } from 'react'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import ToggleSwitch from '../atoms/ToggleSwitch.jsx'
import ColorInputRow from '../molecules/ColorInputRow.jsx'
import Dropdown from '../molecules/Dropdown.jsx'
import LabeledControl from '../molecules/LabeledControl.jsx'
import Slider from '../molecules/Slider.jsx'
import ColorPickerPopover from './ColorPickerPopover.jsx'
import WindowFrame from './WindowFrame.jsx'

/* MotionWindow — the motion styles window, lifted from kol-fxr (editor/shell/generate/MotionWindow.jsx,
   plan-2026-12-08-ds-owns-the-ui 3.2): the moving loops of the Line Swell group on the window frame. Style and Preset in
   the header, the loop's own sections as the steps, the section's rows, a preview that plays the loop, and the foot.
   Apply puts the chosen loop on the page as a loop layer with the window's settings.
   generators (the app's loop registry): `presetsInGroup(group)`, `loopById(id)` → { id, label, params, duration, draw,
   about, lineSwell }, `presetParams(preset)`, `presetLayerPatch(preset, group)`. `addLayer(type, fields)` adds the layer;
   `plainLabel(key)` reads a param key in plain words; `picker` the colour rows' picker (ColorPickerPopover unset). */
const GROUP = 'lineswell'
const fmt = (r) => r.format ?? ((v) => Number(v).toFixed(String(r.step ?? 1).split('.')[1]?.length ?? 0))

/* the moving presets */
function motionPresets(g) {
  return g.presetsInGroup(GROUP).filter((p) => g.loopById(p.loop)?.lineSwell?.kind === 'loop')
}
const defaultsOf = (def) => Object.fromEntries(def.params.map((r) => [r.key, r.default]))

function Control({ r, value, set, picker }) {
  switch (r.type) {
    case 'range': return <Slider readout="input" aria-label={r.label} value={Number(value)} min={r.min} max={r.max} step={r.step} formatValue={fmt(r)} onChange={set} className="w-full" />
    case 'select': return <Dropdown ariaLabel={r.label} value={value} options={r.options} onChange={set} className="w-full" />
    case 'toggle': return <ToggleSwitch aria-label={r.label} checked={!!value} onChange={set} />
    case 'color': return <ColorInputRow joined picker={picker} label={r.label} value={value} onChange={set} />
    case 'text': return <Input size="sm" aria-label={r.label} value={value ?? ''} onChange={(e) => set(e.target.value)} className="w-full" />
    default: return null
  }
}

/* the loop, playing: the engine's own draw at its own duration */
function LoopPreview({ def, params }) {
  const ref = useRef(null)
  const live = useRef(params)
  live.current = params
  useEffect(() => {
    const cv = ref.current
    const ctx = cv.getContext('2d')
    let raf = 0
    const t0 = performance.now()
    const tick = (now) => {
      const u = (((now - t0) / 1000) / (def.duration || 3)) % 1
      try { def.draw(ctx, u, cv.width, cv.height, live.current) } catch { /* a half-typed value draws nothing this frame */ }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [def])
  return <canvas ref={ref} width={512} height={512} className="aspect-square w-full rounded-[var(--kol-radius-4)] bg-surface-primary" data-preview-pad />
}

export default function MotionWindow({ onClose, generators: g, addLayer, plainLabel, picker = ColorPickerPopover }) {
  const named = (r) => ({ ...r, label: plainLabel(r.label) })
  const presets = useMemo(() => (g ? motionPresets(g) : []), [g])
  const styles = useMemo(() => [...new Set(presets.map((p) => p.loop))].map((id) => ({ value: id, label: g.loopById(id).label })), [presets, g])
  const [presetId, setPresetId] = useState(presets[0]?.id)
  const preset = presets.find((p) => p.id === presetId) ?? presets[0]
  const def = preset && g.loopById(preset.loop)
  const fromPreset = (p) => ({ ...defaultsOf(g.loopById(p.loop)), ...g.presetParams(p) })
  const [params, setParams] = useState(() => (preset ? fromPreset(preset) : {}))
  const [edited, setEdited] = useState(false)
  const sections = useMemo(() => (def ? [...new Set(def.params.map((r) => r.section ?? 'Settings'))] : []), [def])
  const [step, setStep] = useState(sections[0])
  const current = sections.includes(step) ? step : sections[0]

  if (!def) return null
  const pick = (p) => { setPresetId(p.id); setParams(fromPreset(p)); setEdited(false) }
  const pickStyle = (loopId) => pick(presets.find((p) => p.loop === loopId))
  const set = (key) => (v) => { setParams((p) => ({ ...p, [key]: v })); setEdited(true) }
  const apply = () => {
    addLayer('loop', { ...g.presetLayerPatch(preset, GROUP), ...params })
    onClose()
  }
  const rows = def.params.filter((r) => (r.section ?? 'Settings') === current).map(named)
  const presetOptions = presets.filter((p) => p.loop === def.id).map((p) => ({ value: p.id, label: p.label }))

  return (
    <WindowFrame
      movable="motion"
      dock={['Motion']}
      onClose={onClose}
      title={def.label}
      kind="Motion"
      dataWindow="motion"
      steps={sections.map((s) => ({ key: s, label: s }))}
      step={current}
      onStep={setStep}
      actions={(
        <div className="mr-1 flex items-center gap-3">
          <LabeledControl horizontal labelWidth="auto" label="Style">
            <Dropdown ariaLabel="Style" data-control="Style" value={def.id} options={styles} onChange={pickStyle} className="w-35" />
          </LabeledControl>
          <LabeledControl horizontal labelWidth="auto" label="Preset">
            <Dropdown ariaLabel="Preset" data-control="Preset" value={edited ? 'custom' : preset.id} options={[...(edited ? [{ value: 'custom', label: 'Custom' }] : []), ...presetOptions]} onChange={(v) => v !== 'custom' && pick(presets.find((p) => p.id === v))} className="w-35" />
          </LabeledControl>
        </div>
      )}
      aside={(
        <div className="flex flex-col" data-preview-column>
          <header className="flex items-baseline justify-between pb-4">
            <h3 className="kol-ui-section text-surface-on-primary">Preview</h3>
            <span className="kol-ui-help text-oq-64">●  Live</span>
          </header>
          <LoopPreview def={def} params={params} />
          <div className="flex justify-between border-b border-ui-line pt-3 pb-5">
            <span className="kol-ui-help text-oq-64">{def.duration || 3} s loop</span>
            <span className="kol-ui-meta text-oq-64">512 × 512 px</span>
          </div>
          {def.about && <p className="kol-ui-help pt-6 text-oq-64">{def.about}</p>}
        </div>
      )}
      footer={(
        <>
          <Button onClick={() => pick(preset)}>Reset</Button>
          <span className="flex-1" />
          <Button onClick={onClose}>Cancel</Button>
          <Button tone="primary" onClick={apply}>Apply</Button>
        </>
      )}
    >
      <section className="flex flex-col gap-4" data-group={current}>
        <h3 className="kol-ui-section text-surface-on-primary">{current}</h3>
        <div className="grid grid-cols-2 gap-x-3 gap-y-2">
          {rows.map((r) => (
            <div key={r.key} data-control={r.label}>
              {r.type === 'toggle'
                ? <LabeledControl horizontal labelWidth={160} label={r.label}><Control r={r} value={params[r.key]} set={set(r.key)} picker={picker} /></LabeledControl>
                : <LabeledControl label={r.label}><Control r={r} value={params[r.key]} set={set(r.key)} picker={picker} /></LabeledControl>}
            </div>
          ))}
        </div>
      </section>
    </WindowFrame>
  )
}
