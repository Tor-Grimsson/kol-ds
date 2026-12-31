import { useMemo, useRef, useState } from 'react'
import Button from '../atoms/Button.jsx'
import Toggle from '../atoms/Toggle.jsx'
import Input from '../atoms/Input.jsx'
import ColorInputRow from '../molecules/ColorInputRow.jsx'
import MenuDropdown from '../molecules/MenuDropdown.jsx'
import LabeledControl from '../molecules/LabeledControl.jsx'
import PaletteSpecimen from '../molecules/PaletteSpecimen.jsx'
import { LabeledControlSection } from './SettingsPanel.jsx'
import PickerFill from './PickerFill.jsx'
import WindowFrame from './WindowFrame.jsx'

const ROLE_LABELS = { bg: 'Background', fg: 'Ink', accent: 'Accent', dim: 'Dim', warm: 'Warm' }
const DOC_SLOT_ROLE = { 0: 'fg', 1: 'warm', 3: 'dim', 4: 'accent', 5: 'bg' }
const hex6 = (h) => h.slice(0, 7).toLowerCase()
const fresh = ({ randomSeed, oklchToHex, generatePalette, mulberry32 }) => {
  const seed = randomSeed()
  const base = oklchToHex(0.62, 0.14, Math.random() * 360)
  return { seed, base, relation: 'analogous', items: generatePalette(mulberry32(seed), { base, relation: 'analogous', count: 5 }).map((hex) => ({ hex, locked: false })) }
}

export default function WindowColorModes({ onClose, engine, picker: Picker = PickerFill }) {
  const {
    layers, selectedId, updateLayer, setColorAt, library, addItem, allPalettes, assignRoles, contrast, findLayerDeep,
    generatePalette, mulberry32, randomSeed, RELATIONS, resolvePalette, ROLES, loopById,
  } = engine
  const first = useRef(null)
  if (!first.current) first.current = fresh(engine)
  const [relation, setRelation] = useState(first.current.relation)
  const [seed, setSeed] = useState(first.current.seed)
  const [base, setBase] = useState(first.current.base)
  const [items, setItems] = useState(first.current.items)
  const [loaded, setLoaded] = useState(null)
  const [step, setStep] = useState('base')
  const saved = useMemo(() => allPalettes(library), [library]) // eslint-disable-line react-hooks/exhaustive-deps
  const [picking, setPicking] = useState(null)

  const regen = ({ b = base, rel = relation, n = items.length, s = seed } = {}) => {
    const next = generatePalette(mulberry32(s), { base: b, relation: rel, count: n })
    setItems((prev) => next.map((hex, i) => (prev[i]?.locked ? prev[i] : { hex, locked: false })))
    setLoaded(null)
  }
  const roll = () => { const s = randomSeed(); setSeed(s); regen({ s }) }
  const changeBase = (h) => { const b = hex6(h); setBase(b); regen({ b }) }
  const changeRelation = (rel) => { setRelation(rel); regen({ rel }) }
  const changeCount = (v) => { const n = Number(v); if (Number.isInteger(n) && n >= 2 && n <= 8) regen({ n }) }
  const edit = (i, h) => { setItems((prev) => prev.map((x, j) => (j === i ? { ...x, hex: hex6(h) } : x))); setLoaded(null) }
  const toggleLock = (i) => setItems((prev) => prev.map((x, j) => (j === i ? { ...x, locked: !x.locked } : x)))
  const remove = (i) => { setItems((prev) => prev.filter((_, j) => j !== i)); setLoaded(null) }
  const load = (id) => {
    const p = saved.find((x) => x.id === id)
    if (!p) return
    const colors = p.colors.slice(0, 8)
    setItems((colors.length >= 2 ? colors : [...colors, ...colors]).map((hex) => ({ hex: hex6(hex), locked: false })))
    setLoaded({ name: p.name, roles: p.colors.length <= 8 ? p.roles : null })
  }
  const reset = () => { const f = first.current; setRelation(f.relation); setSeed(f.seed); setBase(f.base); setItems(f.items); setLoaded(null) }

  const colors = items.map((x) => x.hex)
  const roles = loaded?.roles ?? assignRoles(colors)
  const relLabel = RELATIONS.find((x) => x.id === relation)?.label ?? 'Palette'
  const palette = { name: loaded?.name ?? relLabel, relation, colors, roles }
  const rolesOf = (hex) => ROLES.filter((r) => roles[r]?.toLowerCase() === hex).map((r) => ROLE_LABELS[r]).join(', ')

  const layer = selectedId && selectedId !== 'canvas' ? findLayerDeep(layers, selectedId) : null
  const schema = layer?.type === 'loop' ? loopById(layer.loopId)?.params : null
  const apply = () => {
    if (!layer || !schema) return
    const next = resolvePalette(layer, schema, palette, { rotate: true })
    updateLayer(layer.id, Object.fromEntries(schema.filter((p) => p.type === 'color').map((p) => [p.key, next[p.key]])))
    onClose()
  }
  const applyDocument = () => { Object.entries(DOC_SLOT_ROLE).forEach(([i, r]) => setColorAt(Number(i), roles[r])); onClose() }

  const pickValue = picking ? (picking.at === 'base' ? base : items[picking.at]?.hex) : null
  const onPick = ({ value }) => (picking.at === 'base' ? changeBase(value) : edit(picking.at, value))
  const locked = items.filter((x) => x.locked).length

  const steps = [
    { key: 'base', label: 'Base', state: () => `${relLabel}, ${items.length} colors` },
    { key: 'colors', label: 'Colors', state: () => (locked ? `${items.length} colors, ${locked} locked` : `${items.length} colors`) },
    { key: 'palettes', label: 'Palettes', state: () => loaded?.name ?? `${saved.length} saved` },
  ]

  return (
    <WindowFrame
      movable="color-modes"
      onClose={onClose}
      title="Color Modes"
      kind={palette.name}
      dataWindow="color-modes"
      data-editor-keep-selection=""
      steps={steps}
      step={step}
      onStep={setStep}
      output={{
        title: 'Preview', live: true, children: <PaletteSpecimen roles={roles} />, colors,
        rows: colors.map((c, i) => ({ key: i, label: rolesOf(c) || `Color ${i + 1}`, value: c.toUpperCase() })),
        notes: [contrast(roles.bg, roles.fg) < 4.5 && { icon: 'info', text: 'Ink on background is under 4.5:1' }, 'Updates as you adjust settings.'],
      }}
      footer={(
        <>
          <Button onClick={reset}>Reset</Button>
          <Button onClick={roll} data-control="Roll">Roll</Button>
          <span className="flex-1" />
          <Button onClick={onClose}>Cancel</Button>
          {schema && <Button onClick={apply}>Apply to layer</Button>}
          <Button variant="accent" onClick={applyDocument}>Apply to document</Button>
        </>
      )}
    >
      {step === 'base' && (
        <LabeledControlSection variant="window" label="Base" end="One color makes the palette">
          <div className="grid grid-cols-2 gap-x-3 gap-y-2">
            <LabeledControl label="Base">
              <ColorInputRow joined picker={Picker} label="Base" value={base} onChange={changeBase} lit={picking?.at === 'base'} onSwatch={(e) => setPicking({ at: 'base', el: e.currentTarget })} />
            </LabeledControl>
            <LabeledControl label="Colors">
              <Input size="xs" aria-label="Colors" type="number" min={2} max={8} value={items.length} onChange={(e) => changeCount(e.target.value)} className="w-full" />
            </LabeledControl>
            <LabeledControl label="Relationship">
              <MenuDropdown ariaLabel="Relationship" value={relation} options={RELATIONS.map((r) => ({ value: r.id, label: r.label }))} onChange={changeRelation} className="w-full" />
            </LabeledControl>
          </div>
        </LabeledControlSection>
      )}
      {step === 'colors' && (
        <LabeledControlSection variant="window" label="Colors" end="Lock keeps a color on Roll">
          <div className="flex flex-col gap-1" data-color-rows={items.length}>
            {items.map((x, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="min-w-0 flex-1">
                  <ColorInputRow joined picker={Picker} label={`Color ${i + 1}`} value={x.hex} onChange={(h) => edit(i, h)} lit={picking?.at === i} onSwatch={(e) => setPicking({ at: i, el: e.currentTarget })} />
                </div>
                <span className="kol-ui-meta w-28 shrink-0 truncate text-oq-64">{rolesOf(x.hex)}</span>
                <Toggle icon="unlock" iconOn="lock" label={`${x.locked ? 'Unlock' : 'Lock'} color ${i + 1}`} pressed={!!x.locked} onChange={() => toggleLock(i)} />
                <span className={items.length <= 2 ? 'invisible pointer-events-none' : 'contents'} aria-hidden={items.length <= 2 || undefined}>
                  <Button iconOnly="trash" aria-label={`Delete color ${i + 1}`} tabIndex={items.length <= 2 ? -1 : undefined} onClick={() => remove(i)} />
                </span>
              </div>
            ))}
          </div>
        </LabeledControlSection>
      )}
      {step === 'palettes' && (
        <LabeledControlSection variant="window" label="Palettes" end="Saved in your library">
          <div className="grid grid-cols-2 gap-x-3 gap-y-2">
            <LabeledControl label="Load">
              <MenuDropdown ariaLabel="Load palette" value="" options={[{ value: '', label: 'Load palette…' }, ...saved.map((p) => ({ value: p.id, label: p.name }))]} onChange={(v) => v && load(v)} className="w-full" />
            </LabeledControl>
            <Button className="self-end" onClick={() => addItem('palette', { name: palette.name, colors })}>Save</Button>
          </div>
        </LabeledControlSection>
      )}
      <Picker variant="panel" anchor={picking?.el} open={!!picking} onClose={() => setPicking(null)} color={pickValue?.toUpperCase()} onChange={onPick} />
    </WindowFrame>
  )
}
