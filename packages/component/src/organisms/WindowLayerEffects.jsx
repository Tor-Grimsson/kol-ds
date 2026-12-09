import { useState } from 'react'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import ToggleCheckbox from '../atoms/ToggleCheckbox.jsx'
import OptionRow from '../molecules/OptionRow.jsx'
import { ModalDialog } from '../molecules/Modal.jsx'
import { Tooltip } from '../utilities/Popover.jsx'

/* WindowLayerEffects — the Layer Effects window, lifted from kol-fxr (editor/shell/windows/WindowLayerEffects.jsx,
   plan-2026-12-08-ds-owns-the-ui 3.2): every effect listed, each with its on and off; add and remove on the ones that
   stack; the selected row's controls on the right; Move up and Move down among its own kind; Scale with Object; Fill
   Opacity; Close. 820 wide (`--kol-window-effects-w`). With no layer it draws nothing.
   engine (the app's): `layer` the selected layer or null, `palette`, `patch(fields)` writes that layer (fxr: useLayerEdit
   with history 'coalesce'), `LAYER_EFFECTS` [{ id, label, stack, params }], `layerEffectsOf(layer)` → effects,
   `makeEffect(id, enabled)` → effect. `ParamList`: the component that draws an effect's controls, called with
   { schema, layer, setProp, palette, flat, wide }. */
export default function WindowLayerEffects({ onClose, engine, ParamList }) {
  const { layer } = engine
  if (!layer) return null
  return <Window key={layer.id} layer={layer} engine={engine} ParamList={ParamList} onClose={onClose} />
}

function Window({ layer, engine, ParamList, onClose }) {
  const { palette, patch, LAYER_EFFECTS, layerEffectsOf, makeEffect } = engine
  const effects = layerEffectsOf(layer)
  const [sel, setSel] = useState(LAYER_EFFECTS[0].id)
  const write = (next) => patch({ effects: next })

  const rows = LAYER_EFFECTS.flatMap((def) => {
    const inst = effects.filter((e) => e.id === def.id)
    return inst.length ? inst.map((e) => ({ def, e })) : [{ def, e: null }]
  })
  const row = rows.find((r) => (r.e ? r.e.key === sel : r.def.id === sel)) ?? rows[0]

  const ensure = (r, enabled) => {
    if (r.e) return r.e
    const e = makeEffect(r.def.id, enabled)
    write([...effects, e])
    setSel(e.key)
    return e
  }
  const toggle = (r) => {
    if (!r.e) { ensure(r, true); return }
    write(effects.map((e) => (e.key === r.e.key ? { ...e, enabled: e.enabled === false } : e)))
  }
  const add = (r) => {
    const e = makeEffect(r.def.id, true)
    const at = r.e ? effects.indexOf(r.e) + 1 : effects.length
    write([...effects.slice(0, at), e, ...effects.slice(at)])
    setSel(e.key)
  }
  const remove = (r) => {
    if (!r.e) return
    write(effects.filter((e) => e.key !== r.e.key))
    setSel(r.def.id)
  }
  const move = (dir) => {
    if (!row.e) return
    const same = effects.filter((e) => e.id === row.e.id)
    const i = same.indexOf(row.e), j = i + dir
    if (j < 0 || j >= same.length) return
    const a = effects.indexOf(same[i]), b = effects.indexOf(same[j])
    const next = [...effects]; [next[a], next[b]] = [next[b], next[a]]
    write(next)
  }
  const setParam = (k, v) => {
    const e = row.e ?? ensure(row, true)
    const base = row.e ? effects : [...effects, e]
    write(base.map((x) => (x.key === e.key ? { ...x, enabled: true, params: { ...x.params, [k]: v } } : x)))
  }
  const params = { ...Object.fromEntries(row.def.params.map((p) => [p.key, p.default])), ...(row.e?.params ?? {}) }
  const sameKind = row.e ? effects.filter((e) => e.id === row.e.id) : []
  const fill = Math.round((layer.effectsFillOpacity ?? 1) * 100)
  const scaled = !!layer.effectsRefW
  const setScaled = (v) => patch({ effectsRefW: v ? (layer.w ?? null) : null })

  return (
    <ModalDialog
      open
      onClose={onClose}
      title="Layer Effects"
      width="var(--kol-window-effects-w)"
      footer={(
        <>
          <ToggleCheckbox aria-label="Scale with Object" checked={scaled} onChange={setScaled} />
          <span className="kol-ui-label cursor-pointer text-surface-on-primary" onClick={() => setScaled(!scaled)}>Scale with Object</span>
          <span className="flex-1" />
          <span className="kol-ui-label text-surface-on-primary">Fill Opacity</span>
          <Input size="sm" aria-label="Fill opacity" type="number" min={0} max={100} value={fill} className="w-18 shrink-0"
            onChange={(e) => { const v = Number(e.target.value); if (Number.isFinite(v)) patch({ effectsFillOpacity: Math.max(0, Math.min(100, v)) / 100 }) }} />
          <Button onClick={onClose}>Close</Button>
        </>
      )}
    >
      <div className="grid h-[540px] max-h-[70vh] grid-cols-[280px_1px_1fr]" data-window="layer-effects">
        <div className="flex min-h-0 flex-col">
          <div className="flex min-h-0 flex-1 flex-col gap-px overflow-y-auto px-2" role="listbox" aria-label="Effects">
            {rows.map((r) => {
              const id = r.e ? r.e.key : r.def.id
              const on = !!r.e && r.e.enabled !== false
              const active = row === r
              return (
                <OptionRow key={id} size="xs" height={24} role="option" aria-selected={active} active={active} onClick={() => setSel(id)} data-effect-row={r.def.id} className="shrink-0"
                  leadingLabelled leading={(
                    <span onClick={(ev) => ev.stopPropagation()} className="inline-flex">
                      <ToggleCheckbox aria-label={`${r.def.label} on`} checked={on} onChange={() => toggle(r)} />
                    </span>
                  )}
                  label={r.def.label}
                  trailing={r.def.stack && (
                    <span className="flex items-center" onClick={(ev) => ev.stopPropagation()}>
                      <Tooltip label={`Add ${r.def.label}`}><Button iconOnly="plus" aria-label={`Add ${r.def.label}`} onClick={() => add(r)}/></Tooltip>
                      <Tooltip label={`Remove ${r.def.label}`}><Button iconOnly="x" aria-label={`Remove ${r.def.label}`} disabled={!r.e} onClick={() => remove(r)}/></Tooltip>
                    </span>
                  )} />
              )
            })}
          </div>
          <div className="flex items-center gap-1 px-2 py-2">
            <Tooltip label="Move up"><Button iconOnly="chevron-up" aria-label="Move up" disabled={!row.e || sameKind.indexOf(row.e) <= 0} onClick={() => move(-1)}/></Tooltip>
            <Tooltip label="Move down"><Button iconOnly="chevron-down" aria-label="Move down" disabled={!row.e || sameKind.indexOf(row.e) >= sameKind.length - 1} onClick={() => move(1)}/></Tooltip>
          </div>
        </div>
        <div role="separator" className="bg-(--kol-ui-line)" />
        <div className="flex min-h-0 flex-col gap-2 overflow-y-auto px-4" data-effect-params={row.def.params.length}>
          <ParamList schema={row.def.params} layer={params} setProp={setParam} palette={palette} flat wide />
        </div>
      </div>
    </ModalDialog>
  )
}
