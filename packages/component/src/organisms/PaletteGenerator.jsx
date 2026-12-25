import { useMemo, useRef, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import Button from '../atoms/Button.jsx'
import ButtonGroup from '../molecules/ButtonGroup.jsx'
import ButtonSplit from '../molecules/ButtonSplit.jsx'
import Input from '../atoms/Input.jsx'
import PickerFill from './PickerFill.jsx'
import { hexToHsl, hslToHex } from '../hooks/colorMath.js'

const ROLE_LABELS = { bg: 'Background', fg: 'Ink', accent: 'Accent', dim: 'Dim', warm: 'Warm' }
const DOC_SLOT_ROLE = { 0: 'fg', 1: 'warm', 3: 'dim', 4: 'accent', 5: 'bg' }
const KEYS = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }

const hex6 = (h) => h.slice(0, 7).toLowerCase()
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))

function Spectrum({ colors, onMove }) {
  const box = useRef(null)
  const at = (e) => {
    const r = box.current.getBoundingClientRect()
    return { h: clamp((e.clientX - r.left) / r.width, 0, 1) * 360, l: clamp(1 - (e.clientY - r.top) / r.height, 0.02, 0.98) * 100 }
  }
  return (
    <div ref={box} role="group" aria-label="Palette spectrum" className="kol-palette-spectrum relative h-32 w-full shrink-0 touch-none rounded-[var(--kol-radius-4)]">
      {colors.map((hex, i) => {
        const { h, s, l } = hexToHsl(hex)
        const move = (nh, nl) => onMove(i, hslToHex(nh, s, clamp(nl, 2, 98)))
        return (
          <span key={i} role="slider" tabIndex={0} aria-label={`Color ${i + 1}`} aria-valuemin={0} aria-valuemax={360} aria-valuenow={Math.round(h)} aria-valuetext={hex.toUpperCase()}
            data-palette-flag={i}
            className="kol-palette-flag absolute size-3.5 -translate-x-1/2 -translate-y-1/2 cursor-grab rounded-[var(--kol-radius-2)] outline-none active:cursor-grabbing"
            style={{ left: `${(h / 360) * 100}%`, top: `${100 - l}%`, background: hex }}
            onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
            onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) { const p = at(e); move(p.h, p.l) } }}
            onKeyDown={(e) => { const k = KEYS[e.key]; if (!k) return; e.preventDefault(); const step = e.shiftKey ? 10 : 2; move(h + k[0] * step, l + k[1] * step) }} />
        )
      })}
    </div>
  )
}

/**
 * PaletteGenerator — Makes a palette of colours. Roll, tune, lock and save a palette of colours.
 *
 * Each colour is a flag on the spectrum: drag it across for its hue and up or down for its lightness. Roll makes a new
 * palette from the base and keeps the locked colours. The palette maths and the open file come from the host as `engine`.
 *
 * @param {Object} engine             `{ ROLES, RELATIONS, generatePalette, assignRoles, contrast, oklchToHex, resolvePalette, allPalettes, mulberry32, randomSeed, findLayerDeep, loopById, layers, selectedId, updateLayer, setColorAt, library, addItem }`
 * @param {'xs'|'sm'|'md'} [controlSize]  the size of its buttons and fields
 */
export function PaletteGenerator({ engine, controlSize: cs }) {
  const {
    layers, selectedId, updateLayer, setColorAt, library, addItem, allPalettes, assignRoles, contrast, findLayerDeep,
    generatePalette, mulberry32, oklchToHex, randomSeed, RELATIONS, resolvePalette, ROLES, loopById,
  } = engine
  const [relation, setRelation] = useState('analogous')
  const [seed, setSeed] = useState(randomSeed)
  const [base, setBase] = useState(() => oklchToHex(0.62, 0.14, Math.random() * 360))
  const [items, setItems] = useState(() => generatePalette(mulberry32(seed), { base, relation, count: 5 }).map((hex) => ({ hex, locked: false })))
  const [loaded, setLoaded] = useState(null)
  const saved = useMemo(() => allPalettes(library), [library]) // eslint-disable-line react-hooks/exhaustive-deps

  const regen = ({ b = base, rel = relation, n = items.length, s = seed } = {}) => {
    const next = generatePalette(mulberry32(s), { base: b, relation: rel, count: n })
    setItems((prev) => next.map((hex, i) => (prev[i]?.locked ? prev[i] : { hex, locked: false })))
    setLoaded(null)
  }
  const roll = (rel = relation) => { const s = randomSeed(); setSeed(s); setRelation(rel); regen({ s, rel }) }
  const changeBase = (h) => { const b = hex6(h); setBase(b); regen({ b }) }
  const changeCount = (v) => { const n = Number(v); if (Number.isInteger(n) && n >= 2 && n <= 8) regen({ n }) }
  const edit = (i, h) => { setItems((prev) => prev.map((x, j) => (j === i ? { ...x, hex: hex6(h) } : x))); setLoaded(null) }
  const toggleLock = (i) => setItems((prev) => prev.map((x, j) => (j === i ? { ...x, locked: !x.locked } : x)))
  const remove = (i) => { setItems((prev) => prev.filter((_, j) => j !== i)); setLoaded(null) }
  const load = (p) => {
    const colors = p.colors.slice(0, 8)
    setItems((colors.length >= 2 ? colors : [...colors, ...colors]).map((hex) => ({ hex: hex6(hex), locked: false })))
    setLoaded({ name: p.name, roles: p.colors.length <= 8 ? p.roles : null })
  }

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
    const patch = Object.fromEntries(schema.filter((p) => p.type === 'color').map((p) => [p.key, next[p.key]]))
    updateLayer(layer.id, patch)
  }
  const applyDocument = () => Object.entries(DOC_SLOT_ROLE).forEach(([i, r]) => setColorAt(Number(i), roles[r]))

  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="flex items-center gap-2">
        <PickerFill color={base.toUpperCase()} onChange={({ value }) => changeBase(value)} size="sm" label="Base" />
        <span className="kol-helper-10 uppercase text-meta">Base</span>
        <span className="kol-mono-10 flex-1 text-meta">{base.toUpperCase()}</span>
        <span className="kol-helper-10 uppercase text-meta">Colors</span>
        <Input stepper size={cs} value={items.length} onCommit={(text) => { const n = parseInt(text, 10); if (Number.isFinite(n)) changeCount(Math.max(2, Math.min(8, n))) }} className="w-16" aria-label="Colors" />
      </div>

      <ButtonSplit size={cs} iconLeft="dices" onClick={() => roll()} menuLabel="Relationship"
        items={RELATIONS.map((r) => ({ label: r.label, onPress: () => roll(r.id) }))}>
        Roll {relLabel}
      </ButtonSplit>

      <Spectrum colors={colors} onMove={edit} />

      <div className="flex flex-col gap-1">
        {items.map((x, i) => (
          <div key={i} className="flex items-center gap-2">
            <PickerFill color={x.hex.toUpperCase()} onChange={({ value }) => edit(i, value)} size="sm" label={`Color ${i + 1}`} />
            <span className="kol-helper-10 flex-1 truncate uppercase text-meta">{rolesOf(x.hex)}</span>
            <span className="kol-mono-10 text-meta">{x.hex.toUpperCase()}</span>
            <ButtonGroup variant="icons" size="xs" options={[
              { icon: x.locked ? 'lock' : 'unlock', ariaLabel: `${x.locked ? 'Unlock' : 'Lock'} color ${i + 1}`, pressed: x.locked, onPress: () => toggleLock(i) },
              ...(items.length > 2 ? [{ icon: 'trash', ariaLabel: `Delete color ${i + 1}`, onPress: () => remove(i) }] : []),
            ]} />
          </div>
        ))}
      </div>
      {contrast(roles.bg, roles.fg) < 4.5 && (
        <span className="kol-mono-10 inline-flex items-center gap-1 text-meta"><IconLoader name="info" size={12} />Ink on background is under 4.5:1</span>
      )}

      <ButtonGroup align="left">
        <ButtonSplit size={cs} onClick={() => addItem('palette', { name: palette.name, colors })} menuLabel="Load palette"
          items={saved.map((p) => ({ label: `Load ${p.name}`, onPress: () => load(p) }))}>
          Save
        </ButtonSplit>
        {schema
          ? <ButtonSplit size={cs} onClick={applyDocument} menuLabel="Apply to" items={[{ label: 'Apply to layer', onPress: apply }]}>Apply to document</ButtonSplit>
          : <Button variant="primary" size={cs} onClick={applyDocument}>Apply to document</Button>}
      </ButtonGroup>
    </div>
  )
}

export default PaletteGenerator
