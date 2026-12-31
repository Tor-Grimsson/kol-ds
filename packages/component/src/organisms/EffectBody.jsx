import { useRef, useState } from 'react'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import ButtonGroup from '../molecules/ButtonGroup.jsx'
import MenuDropdown from '../molecules/MenuDropdown.jsx'
import LabeledControl from '../molecules/LabeledControl.jsx'
import NavRow from '../molecules/NavRow.jsx'
import { PopoverPanel, usePopover } from '../utilities/Popover.jsx'
import TabsRow from '../molecules/TabsRow.jsx'
import {LabeledControlSection } from './SettingsPanel.jsx'

/**
 * EffectBody: An effect's settings, Effect and Motion tabs. kol-fxr's effect panel (`editor/labs/Effect.jsx`), lifted
 * 2026-12-09 (plan-2026-12-08-ds-owns-the-ui 3.2): an effect layer's settings over its filter chain, on rail sections.
 *
 * The app's engine arrives as one `engine` object (kol-fxr's `labs/engine.js` module as it is), of which this part
 * calls: useComposeState, useLayerEdit, useLabsKeys, useAppSettings, setAppSetting, useRollSeed, resolvedChain,
 * categoryOf, effectCategories, FILTERS, FX_RACK_GROUPS, MAX_FILTERS, rackGroupFilters, postProcessingFilters,
 * PHOTO_SCHEMA, paramTab, presetParamOf, presetPatchFor, canEffectLevel, randomEffectPreset, randomEffectId,
 * nudgeSettings, allScopeParams, deriveScopes, tidyScopes, computeRoll, SEED_MIN_PARAMS, mulberry32, randomSeed,
 * aboutOf, ensureWebcam, stillToDataUrl.
 * The app's own schema renderers arrive as `parts` { ParamList, InputList, ModulateList, SweepStack } (kol-fxr's
 * `labs/Params.jsx` and `labs/Parts.jsx`), until they are the DS's.
 *
 * `layer`, `tab` ('effect' | 'anim'), `editor` (the body sits in the editor's rail, where R and Shift+R stay the
 * editor's keys).
 */
export const EFFECT_TABS = [{ value: 'effect', label: 'Effect' }, { value: 'anim', label: 'Motion' }]

const opts = (options) => options.map((o) => (typeof o === 'object' && o !== null
  ? { value: String(o.value), label: String(o.label ?? o.value) }
  : { value: String(o), label: String(o) }))

function ParamSelect({ value, options, onChange, className = 'min-w-0 flex-1' }) {
  return <MenuDropdown fused={false} value={String(value)} options={opts(options)} className={className} onChange={(v) => onChange(options.find((o) => String(o?.value ?? o) === v)?.value ?? v)} />
}

const OFF_ON = [{ value: 'off', label: 'Off' }, { value: 'on', label: 'On' }]
/**
 * OffOn: A choice of Off or On.
 *
 * @param {boolean}  on        On is picked
 * @param {Function} onChange  `(on) => void`
 * @param {string}   [label]   the choice's name, for a screen reader
 */
export function OffOn({ on, onChange, label }) {
  return <TabsRow variant="track" choice ariaLabel={label} className="w-full" tabs={OFF_ON} value={on ? 'on' : 'off'} onChange={(v) => onChange(v === 'on')} />
}

function CommitInput({ value, onCommit, lead, ...rest }) {
  return <Input size="xs" prefix={lead} className="min-w-0 flex-1" value={String(value)} onCommit={(text) => { if (text !== '') onCommit(text) }} {...rest} />
}

/**
 * AboutButton: A button that opens a short text on a card under it.
 *
 * @param {Object} [about]  `{ kind, engine, dimension, still, basis }`: the first three on one quiet line, then the word "still" while `still` is on, and `basis` under them; unset, no button
 */
export function AboutButton({ about }) {
  const [open, setOpen] = useState(false)
  const popover = usePopover({ open, onOpenChange: setOpen, placement: 'bottom-end' })
  if (!about) return null
  return (
    <>
      <Button ref={popover.refs.setReference} {...popover.getReferenceProps()} iconOnly="info" aria-label="About this preset" />
      <PopoverPanel popover={popover} className="kol-ui-label w-80 p-4 text-surface-on-primary">
        <p className="kol-ui-help text-oq-64">{[about.kind, about.engine, about.dimension, about.still && 'still'].filter(Boolean).join(', ')}</p>
        {about.basis && <p className="kol-ui-help mt-2">{about.basis}</p>}
      </PopoverPanel>
    </>
  )
}

/**
 * RollScopes: Buttons that roll one group each.
 *
 * @param {Object[]}  scopes   `[{ id, label }]`, two to a row
 * @param {Function}  onRoll   `(scope) => void`, a press
 * @param {Function}  onReset  `(scope) => void`, a press with Alt held
 * @param {ReactNode} [extra]  buttons after them
 */
export function RollScopes({ scopes, onRoll, onReset, extra = null }) {
  if (!scopes.length && !extra) return null
  return (
    <ButtonGroup columns={2} data-roll-scopes>
      {scopes.map((s) => (
        <Button key={s.id} variant="primary" className="min-w-0 pr-1 pl-1" onClick={(e) => (e.altKey ? onReset(s) : onRoll(s))}>
          <span className="truncate">{s.label}</span>
        </Button>
      ))}
      {extra}
    </ButtonGroup>
  )
}

/**
 * StackCards: The added effects, a row each. From kol-fxr's Effect.jsx: one row each (name, eye, minus), its params
 * under it while on. `ParamList` is the app's schema renderer (EffectBody's `parts.ParamList`); `paramTab` the engine's.
 */
export function StackCards({ chain, from = 0, layer, hostView, toggleFilter, removeFilter, setStagePropAt, palette, ParamList, paramTab }) {
  return chain.slice(from).map((s, i) => {
    const idx = i + from
    const on = s.enabled !== false
    const view = { ...hostView, ...s.params, id: layer.id }
    return (
      <div key={s.key ?? idx} className="flex flex-col gap-2">
        <div className="flex h-(--kol-ctl) items-center gap-1">
          <span className={`kol-ui-label min-w-0 flex-1 truncate ${on ? 'text-surface-on-primary' : 'text-oq-64'}`}>{s.def?.label ?? s.id}</span>
          <Button iconOnly={on ? 'eye-on' : 'eye-off'} aria-label={on ? 'Hide effect' : 'Show effect'} onClick={() => toggleFilter(layer.id, idx)} />
          <Button iconOnly="minus" aria-label="Delete effect" onClick={() => removeFilter(layer.id, idx)} />
        </div>
        {on && s.def && <ParamList flat schema={s.def.params.filter((p) => paramTab(p) !== 'anim')} layer={view} setProp={setStagePropAt(idx)} palette={palette} />}
      </div>
    )
  })
}

function StageRolls({ engine, def, view, tab, onPatch, levels }) {
  const { useRollSeed, paramTab, allScopeParams, tidyScopes, deriveScopes, computeRoll, SEED_MIN_PARAMS } = engine
  const seed = useRollSeed(view)
  const motion = tab === 'anim'
  const params = def.params.filter((p) => (paramTab(p) === 'anim') === motion)
  const all = motion ? params.filter((p) => !p.noRandom) : allScopeParams(params, view)
  const scopes = tidyScopes(deriveScopes(params, view), all)
  const roll = (ps, scope) => { if (ps.length) onPatch(computeRoll(view, ps, seed.take(), { stripNoRandom: !!scope?.motion })) }
  const reset = (ps) => { const patch = {}; for (const p of ps) if (p.default !== undefined) patch[p.key] = p.default; if (Object.keys(patch).length) onPatch(patch) }
  if (!all.length && !scopes.length) return null
  return (
    <>
      {all.length >= SEED_MIN_PARAMS && (
        <LabeledControl horizontal label="Seed"><CommitInput value={seed.value} aria-label="Seed" onCommit={(s) => { const n = Number(s); if (Number.isFinite(n)) seed.commit(n >>> 0) }} /></LabeledControl>
      )}
      {all.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {levels ?? <Button variant="primary" className="min-w-0 flex-1" onClick={(e) => (e.altKey ? reset(all) : roll(all))}>{motion ? 'Randomize motion' : 'Randomize all'}</Button>}
          <Button iconOnly="refresh" aria-label="Reset to defaults" onClick={() => reset(all)} />
        </div>
      )}
      <RollScopes scopes={scopes} onRoll={(sc) => roll(sc.params, sc)} onReset={(sc) => reset(sc.params)} />
    </>
  )
}

function PostList({ engine, parts, chain, from, layer, hostView, setStagePropAt, filters = null }) {
  const { addFilter, removeFilter, toggleFilter, palette } = engine.useComposeState()
  const options = [{ value: '', label: 'Add FX…' }, ...(filters ?? engine.postProcessingFilters(engine.FILTERS)).map((f) => ({ value: f.id, label: f.label ?? f.id }))]
  return (
    <LabeledControlSection variant="editor" label="Post-Processing">
      <StackCards chain={chain} from={from} layer={layer} hostView={hostView} toggleFilter={toggleFilter} removeFilter={removeFilter} setStagePropAt={setStagePropAt} palette={palette} ParamList={parts.ParamList} paramTab={engine.paramTab} />
      {chain.length < engine.MAX_FILTERS && <ParamSelect value="" options={options} onChange={(id) => { if (id) addFilter(layer.id, id) }} />}
    </LabeledControlSection>
  )
}

/**
 * EffectChips: Pick a photo's halftone effect. Pick a photo layer's halftone effect from its family. Draws nothing for any other effect.
 *
 * @param {Object} engine  your app's effect engine, the one EffectBody takes; this uses `useComposeState`, `resolvedChain`, `effectCategories`, `categoryOf` and `FILTERS`
 * @param {Object} layer  the photo layer
 */
export function EffectChips({ engine, layer }) {
  const { addFilter, replaceFilter } = engine.useComposeState()
  const chain = engine.resolvedChain(layer)
  const eff = chain.findIndex((s) => !s.def?.first)
  const stage = eff < 0 ? null : chain[eff]
  const cat = engine.effectCategories(engine.FILTERS).find((c) => c.id === engine.categoryOf(stage?.id))
  if (layer.fxGroup || cat?.id !== 'halftone') return null
  return (
    <MenuDropdown fused={false}
      className="w-full"
      value={stage?.id ?? ''}
      options={cat.filters.map((f) => ({ value: f.id, label: f.label }))}
      onChange={(id) => { if (!stage) addFilter(layer.id, id); else if (id !== stage.id) replaceFilter(layer.id, eff, id) }}
    />
  )
}

export default function EffectBody({ engine, parts, layer, tab, editor = false }) {
  const { ParamList, InputList, ModulateList, SweepStack } = parts
  const { addFilter, replaceFilter, removeFilter, toggleFilter, updateLayer, palette } = engine.useComposeState()
  const edit = engine.useLayerEdit(layer.id, { history: 'coalesce' })
  const chain = engine.resolvedChain(layer)
  const eff = chain.findIndex((s) => !s.def?.first)
  const at = eff < 0 ? chain.length : eff
  const stage = eff < 0 ? null : chain[eff]
  const bare = chain.map(({ def: _def, ...s }) => s)
  const view = stage ? { ...layer, ...stage.params, id: layer.id } : layer
  const setStagePropAt = (idx) => (k, v) => edit.patch({ filters: bare.map((s, i) => (i === idx ? { ...s, params: { ...s.params, [k]: v } } : s)) })
  const setStageProp = setStagePropAt(at)
  const patchStage = (patch) => updateLayer(layer.id, { filters: bare.map((s, i) => (i === at ? { ...s, params: { ...s.params, ...patch } } : s)) })
  if (!editor) engine.useLabsKeys( // eslint-disable-line react-hooks/rules-of-hooks
    () => { if (stage) updateLayer(layer.id, { filters: bare.map((s, i) => (i === 0 ? { ...s, params: {} } : s)) }) },
    () => { if (stage) patchStage(engine.computeRoll(view, engine.allScopeParams(stage.def.params, view), engine.randomSeed())) },
  )

  const appSettings = engine.useAppSettings()
  const rack = layer.fxGroup ? engine.FX_RACK_GROUPS.find((g) => g.id === layer.fxGroup) : null
  if (rack) {
    if (tab !== 'effect') return stage?.def?.sweeps ? <SweepStack sweeps={Array.isArray(stage.params.sweeps) ? stage.params.sweeps : []} onChange={(sw) => setStageProp('sweeps', sw)} /> : null
    return (
      <>
        <LabeledControlSection variant="editor" label="Effect stack">
          {chain.length === 0 && <p className="kol-ui-help text-oq-64">No effects yet. Add one below.</p>}
          <StackCards chain={chain} from={0} layer={layer} hostView={view} toggleFilter={toggleFilter} removeFilter={removeFilter} setStagePropAt={setStagePropAt} palette={palette} ParamList={ParamList} paramTab={engine.paramTab} />
        </LabeledControlSection>
        {chain.length < engine.MAX_FILTERS && (
          <LabeledControlSection variant="editor" label={rack.label}>
            <ParamSelect value="" options={[{ value: '', label: 'Add effect…' }, ...engine.rackGroupFilters(rack, engine.FILTERS).map((f) => ({ value: f.id, label: `${f.label ?? f.id}${f.kind === 'pixi' ? ', GPU' : ''}` }))]} onChange={(id) => { if (id) addFilter(layer.id, id) }} />
          </LabeledControlSection>
        )}
      </>
    )
  }

  if (!stage) return <ParamList schema={engine.PHOTO_SCHEMA} layer={layer} setProp={edit.setProp} palette={palette} tab={tab === 'anim' ? 'anim' : 'style'} emptyHint={editor ? undefined : 'Pick an effect from the nav.'} />

  const params = stage.def.params.filter((p) => engine.paramTab(p) !== 'anim')
  const pKey = engine.presetParamOf(stage.def.id)
  const pIdx = pKey ? params.findIndex((x) => x.key === pKey) : -1
  let cut = params.length
  if (pIdx >= 0) { let i = pIdx; while (i + 1 < params.length && params[i + 1].type === 'select') i++; cut = i + 1 }
  const head = pIdx > 0 ? params.slice(0, pIdx) : []
  const cluster = pIdx >= 0 ? params.slice(pIdx, cut).map((p) => ({ ...p, section: undefined })) : params
  const auto = { layer: view, setProp: setStageProp, palette }

  if (tab === 'effect') {
    return (
      <>
        {head.length > 0 && <ParamList schema={head} {...auto} />}
        <LabeledControlSection variant="editor">
          <ParamList flat schema={cluster} {...auto} />
          <StageRolls engine={engine} def={stage.def} view={view} tab="effect" onPatch={patchStage} levels={(
            <>
              {[['type', 'Type'], ['category', 'Category'], ['preset', 'Preset']].filter(([lvl]) => engine.canEffectLevel(stage.def, lvl)).map(([lvl, label]) => (
                <Button key={lvl} variant="primary" aria-label={`Randomize ${label.toLowerCase()}`} onClick={() => {
                  const rand = engine.mulberry32(engine.randomSeed() >>> 0)
                  if (lvl === 'preset') { const v = engine.randomEffectPreset(stage.def, view, rand); if (v != null) patchStage(engine.presetPatchFor(stage.def, v)); return }
                  const id = engine.randomEffectId(stage.id, lvl, rand)
                  if (id) replaceFilter(layer.id, at, id)
                }}>{label}</Button>
              ))}
              <Button variant="primary" aria-label="Randomize settings" onClick={() => patchStage(engine.nudgeSettings(view, engine.allScopeParams(params, view), engine.mulberry32(engine.randomSeed() >>> 0)))}>Settings</Button>
              <AboutButton about={engine.aboutOf(stage.def, true)} />
            </>
          )} />
        </LabeledControlSection>
        {cut < params.length && <ParamList schema={params.slice(cut)} {...auto} />}
        <PostList engine={engine} parts={parts} chain={chain} from={at + 1} layer={layer} hostView={view} setStagePropAt={setStagePropAt} />
      </>
    )
  }

  const media = chain.findIndex((s) => s.id === 'fx-media')
  const mediaStage = media < 0 ? null : chain[media]
  return (
    <>
      <InputList schema={stage.def.params} layer={view} setProp={setStageProp} inputs={stage.def.inputs} />
      <ParamList schema={stage.def.params} {...auto} tab="anim" />
      {stage.def.orbit && (
        <LabeledControlSection variant="editor" label="Interaction">
          <LabeledControl horizontal label="Orbit (C)">
            <OffOn on={!!appSettings.grab && view.orbit !== false} onChange={(v) => { setStageProp('orbit', v); if (v && !appSettings.grab) engine.setAppSetting('grab', true) }} />
          </LabeledControl>
        </LabeledControlSection>
      )}
      <LabeledControlSection variant="editor"><StageRolls engine={engine} def={stage.def} view={view} tab="anim" onPatch={patchStage} /></LabeledControlSection>
      {stage.def.sweeps && <SweepStack sweeps={Array.isArray(stage.params.sweeps) ? stage.params.sweeps : []} onChange={(sw) => setStageProp('sweeps', sw)} />}
      <ModulateList schema={stage.def.params} layer={view} setProp={setStageProp} />
      <LabeledControlSection variant="editor"
        label="Media"
        end={!mediaStage?.def && chain.length < engine.MAX_FILTERS && <Button iconOnly="plus" aria-label="Add media motion" onClick={() => addFilter(layer.id, 'fx-media')} />}
      >
        {mediaStage?.def && (
          <>
            <div className="flex h-(--kol-ctl) items-center gap-1">
              <span className="kol-ui-label min-w-0 flex-1 truncate text-surface-on-primary">{mediaStage.def.label ?? mediaStage.id}</span>
              <Button iconOnly="minus" aria-label="Remove media motion" onClick={() => removeFilter(layer.id, media)} />
            </div>
            <ParamList flat schema={mediaStage.def.params} layer={{ ...view, ...mediaStage.params, id: layer.id }} setProp={setStagePropAt(media)} palette={palette} />
          </>
        )}
      </LabeledControlSection>
    </>
  )
}

/**
 * EffectSourceCard: An effect asking for its media. kol-fxr's `SourceCard` from Effect.jsx: an effect picked before any media, the card on the canvas asks for it. `onLibrary` opens
 * the app's media picker for this layer; Upload and Camera write the layer's source through `engine` (useLayerEdit,
 * stillToDataUrl, ensureWebcam). `onApp(layerId, row)`: a first row for the app's own pictures. `title`, `onBack`.
 */
export function EffectSourceCard({ engine, layer, title, onBack, onLibrary, onApp }) {
  const { patch } = engine.useLayerEdit(layer.id)
  const fileRef = useRef(null)
  const onFile = (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    if (file.type.startsWith('video/')) patch({ src: URL.createObjectURL(file), srcType: 'video' })
    else engine.stillToDataUrl(file).then((src) => patch({ src, srcType: 'image' }))
  }
  return (
    <div className="absolute inset-0 z-10 flex items-center justify-center p-8" data-source-card>
      <input ref={fileRef} type="file" accept="image/*,video/*" className="hidden" onChange={onFile} />
      <div className="flex w-80 flex-col gap-3 rounded-[var(--kol-radius-12)] bg-surface-secondary p-4">
        <div className="flex flex-col gap-1">
          <span className="kol-ui-section text-surface-on-primary">{title}</span>
          <span className="kol-ui-help text-oq-64">Pick the media it works on.</span>
        </div>
        <div className="flex flex-col gap-2">
          {onApp && <NavRow size="xs" icon="grid" label="From the app" onClick={(e) => onApp(layer.id, e.currentTarget)} />}
          <NavRow size="xs" icon="image" label="From library" onClick={() => onLibrary?.(layer.id)} />
          <NavRow size="xs" icon="upload" label="Upload" onClick={() => fileRef.current?.click()} />
          <NavRow size="xs" icon="camera" label="Camera" onClick={() => engine.ensureWebcam(layer.id).then(() => patch({ src: null, srcType: 'webcam' })).catch(() => {})} />
          <NavRow size="xs" icon="arrow-left" label="Back" onClick={onBack} />
        </div>
      </div>
    </div>
  )
}
