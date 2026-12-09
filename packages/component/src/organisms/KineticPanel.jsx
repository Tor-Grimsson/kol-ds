import { useRef, useState } from 'react'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import Textarea from '../atoms/Textarea.jsx'
import ToggleCheckbox from '../atoms/ToggleCheckbox.jsx'
import ButtonGroup from '../molecules/ButtonGroup.jsx'
import ColorInputRow from '../molecules/ColorInputRow.jsx'
import Dropdown from '../molecules/Dropdown.jsx'
import DropdownStepper from '../molecules/DropdownStepper.jsx'
import LabeledControl from '../molecules/LabeledControl.jsx'
import { Menu } from '../molecules/Menu.jsx'
import Slider from '../molecules/Slider.jsx'
import TabsRow from '../molecules/TabsRow.jsx'
import { LabeledControlSection } from './SettingsPanel.jsx'

/**
 * KineticPanel — A kinetic type layer's controls, from kol-fxr's `src/editor/labs/Kinetic.jsx` (kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 3.11): the panel Labs and the editor's rail show, drawn once. Replaces the panel lifted
 * from fxr's `editor/compose/inspectors/KineticPanel.jsx` (plan-2026-12-08-ds-owns-the-ui 3.2), which no screen drew.
 * The comp, its presets, knobs, rolls, groups and motion stack stay the app's and arrive as props, every write a callback.
 *
 *   tab           'generate' | 'labs-effect' | 'style' | 'anim'
 *   presets       { tree: [{ label, subs }], list: [{ id, label, sub }], current, onPick(preset) }: Type, Category, Preset
 *   elements      the comp's instances [{ id, text, group }]; selected (index); marked (ids ticked for Group);
 *                 onSelect(i), onMark(id), onGroup(), onUngroup(), onAdd(), onDuplicate(i), onRemove(i), onMove(delta),
 *                 onEditOnCanvas(); onText(text) writes the selected element's text
 *   theme         { options, value, invert, onChange(id, invert) }
 *   textColor     { value, resolved, onChange }; picker: a colour row's popover (ColorInputRow's `picker`)
 *   rolls         { onPreset, onRandomise(tabs | null), onReset, onColor, onAllElements }
 *   seed          { value, onCommit(text) } (an empty box commits nothing)
 *   mixed         { preset, text, theme, invert, textColor }: true where the layers it was opened on differ (reads Mixed)
 *   motion        { count (extra layers), selected, onSelect(i), onAdd(), onRemove() }
 *   knobs         the tab's knobs [{ key, label, section, type: 'color' | 'select' | 'range', value, resolved, options,
 *                 min, max, step, bound, mixed, onChange(v) }]
 *   openType      { features: [{ tag, label }], value: { tag: on }, onToggle(tag, on) }, drawn before the `arrangement` knob
 *   path          { points: [[x, y]], onPoints(points) }, drawn after the `showPath` knob; null hides it
 *   morphBlend    { value, bound, onChange } on the Animation tab; null hides it
 */
const EDIT_TIP = 'Edit elements on the canvas (click to select, drag to move, corners to scale)'
const OFF_ON = [{ value: 'off', label: 'Off' }, { value: 'on', label: 'On' }]
/* kolbox's label and help steps (kol-fxr kolbox.css text-label, text-help, text-meta) */
const LABEL = 'text-[length:var(--kol-kolbox-text)] leading-[var(--kol-kolbox-text-lh)] tracking-[var(--kol-kolbox-text-ls)] font-[var(--kol-kolbox-label-weight,500)]'
const HELP = 'text-[11px] leading-[15px]'
const META = 'font-mono text-[10px] leading-[14px]'
const groupTag = (gid, groups) => (gid ? String.fromCharCode(97 + (groups.indexOf(gid) % 26)) : null)
const decimals = (step) => (step && step < 1 ? (String(step).split('.')[1]?.length ?? 2) : 0)
/* a control's name with Mixed beside it */
const mixedLabel = (label, mixed) => (mixed ? <>{label}<span className="ml-2 text-oq-64">Mixed</span></> : label)

export default function KineticPanel({
  tab, presets,
  elements = [], selected = 0, marked = [], onSelect, onMark, onGroup, onUngroup, onAdd, onDuplicate, onRemove, onMove, onEditOnCanvas, onText,
  theme = {}, textColor = {}, picker, rolls = {}, seed = {}, mixed = {}, motion = {}, knobs = [], openType, path, morphBlend,
}) {
  const idx = Math.min(selected, Math.max(0, elements.length - 1))
  const selInst = elements[idx]
  const generate = tab === 'generate' || tab === 'labs-effect'
  const mIdx = motion.selected ?? 0
  const count = motion.count ?? 0

  /* the knobs in sections, as the rail's eyebrows split them; OpenType goes in before Arrangement and the custom path's
     points after Show path */
  const sections = []
  const push = (title, node) => {
    const last = sections[sections.length - 1]
    if (last && last.title === title) last.rows.push(node)
    else sections.push({ title, rows: [node] })
  }
  if (tab !== 'generate') {
    for (const k of knobs) {
      if (k.key === 'arrangement' && openType) push('OpenType', <OpenTypeMenu key="opentype" {...openType} />)
      push(k.section, <KineticKnob key={k.key} knob={k} picker={picker} />)
      if (k.key === 'showPath' && path) push(k.section, <CustomPathPoints key="points" {...path} />)
    }
  }

  return (
    <>
      {presets && (
        <LabeledControlSection variant="editor">
          <KineticPicker {...presets} mixed={mixed.preset} />
        </LabeledControlSection>
      )}

      {generate ? (
        <>
          <LabeledControlSection variant="editor" label="Elements">
            <ElementList insts={elements} idx={idx} onSelect={onSelect} marked={marked} onMark={onMark} onGroup={onGroup} onUngroup={onUngroup}
              onAdd={onAdd} onDuplicate={onDuplicate} onRemove={onRemove} onMove={onMove} />
            <Button variant="kolbox" tone="primary" className="w-full" aria-label={EDIT_TIP} onClick={() => onEditOnCanvas?.()}>
              Edit on canvas
            </Button>
          </LabeledControlSection>
          <LabeledControlSection variant="editor">
            <LabeledControl variant="kolbox" label={mixedLabel('Text', mixed.text)}>
              <Textarea variant="kolbox" rows={2} aria-label="Text" value={selInst?.text ?? ''} onChange={(e) => onText?.(e.target.value)} />
            </LabeledControl>
            <LabeledControl variant="kolbox" horizontal label={mixedLabel('Theme', mixed.theme)}>
              <Dropdown variant="kolbox" className="min-w-0 flex-1" options={theme.options ?? []} value={theme.value} onChange={(id) => theme.onChange?.(id, !!theme.invert)} />
            </LabeledControl>
            <LabeledControl variant="kolbox" horizontal label={mixedLabel('Invert', mixed.invert)}>
              <TabsRow variant="kolbox" className="w-full" tabs={OFF_ON} value={theme.invert ? 'on' : 'off'} onChange={(v) => theme.onChange?.(theme.value, v === 'on')} />
            </LabeledControl>
            <LabeledControl variant="kolbox" horizontal label={mixedLabel('Text color', mixed.textColor)}>
              <ColorInputRow variant="kolbox" picker={picker} label="Text color" value={textColor.value} resolved={textColor.resolved} onChange={textColor.onChange} />
            </LabeledControl>
          </LabeledControlSection>
          <LabeledControlSection variant="editor">
            <Button variant="kolbox" tone="secondary" className="w-full" onClick={rolls.onPreset}>Randomize preset</Button>
            <div className="flex gap-2">
              <Button variant="kolbox" tone="secondary" className="min-w-0 flex-1" onClick={() => rolls.onRandomise?.(null)}>Randomize all</Button>
              <Button variant="kolbox" iconOnly="refresh" aria-label="Reset to defaults" onClick={rolls.onReset} />
            </div>
            <ButtonGroup layout="grid">
              <Button variant="kolbox" tone="secondary" onClick={rolls.onColor}>Color</Button>
              <Button variant="kolbox" tone="secondary" onClick={() => rolls.onRandomise?.(['style'])}>Type</Button>
              <Button variant="kolbox" tone="secondary" onClick={() => rolls.onRandomise?.(['anim'])}>Motion</Button>
              <Button variant="kolbox" tone="secondary" onClick={rolls.onAllElements}>All elements</Button>
            </ButtonGroup>
            <LabeledControl variant="kolbox" horizontal label="Seed">
              <Input variant="kolbox" className="min-w-0 flex-1" aria-label="Seed" value={String(seed.value ?? '')}
                onCommit={(text) => { if (text !== '') seed.onCommit?.(text) }} />
            </LabeledControl>
          </LabeledControlSection>
        </>
      ) : elements.length > 1 && (
        <p className={`truncate px-4 pb-2 ${HELP} text-oq-64`}>{`Element ${idx + 1}: ${selInst?.text || '—'}`}</p>
      )}

      {tab === 'anim' && (
        <LabeledControlSection variant="editor" label="Motion layers">
          <div className="flex items-center gap-1">
            <TabsRow variant="kolbox" className="min-w-0 flex-1" value={String(mIdx)} onChange={(v) => motion.onSelect?.(Number(v))}
              tabs={[{ value: '0', label: '1' }, ...Array.from({ length: count }, (_, i) => ({ value: String(i + 1), label: String(i + 2) }))]} />
            <Button variant="kolbox" iconOnly="plus" aria-label="Add motion layer" onClick={motion.onAdd} />
            <span className={mIdx === 0 ? 'invisible pointer-events-none' : 'contents'} aria-hidden={mIdx === 0 || undefined}>
              <Button variant="kolbox" iconOnly="x" aria-label="Delete motion layer" onClick={() => { if (mIdx !== 0) motion.onRemove?.() }} />
            </span>
          </div>
        </LabeledControlSection>
      )}

      {sections.map((s, i) => <LabeledControlSection variant="editor" key={`${s.title ?? ''}-${i}`} label={s.title}>{s.rows}</LabeledControlSection>)}

      {tab === 'anim' && morphBlend && (
        <LabeledControlSection variant="editor">
          <MorphBlend {...morphBlend} />
        </LabeledControlSection>
      )}
    </>
  )
}

/* Type, Category, Preset over the catalog; each level steps round the ends */
function KineticPicker({ tree = [], list = [], current, onPick, mixed }) {
  if (!current || !tree.length) return null
  const type = tree.find((t) => t.subs.includes(current.sub)) ?? tree[0]
  const firstOf = (sub) => list.find((p) => p.sub === sub)
  const next = (items, at, dir) => items[(items.indexOf(at) + dir + items.length) % items.length]
  const toType = (t) => { if (t) onPick?.(firstOf(t.subs[0])) }
  const inSub = list.filter((p) => p.sub === current.sub)
  return (
    <>
      <LabeledControl variant="kolbox" horizontal label="Type">
        <DropdownStepper variant="kolbox" value={type.label} options={tree.map((t) => t.label)} onChange={(l) => toType(tree.find((x) => x.label === l))}
          onStep={(d) => toType(next(tree, type, d))} prevLabel="Previous type" nextLabel="Next type" />
      </LabeledControl>
      <LabeledControl variant="kolbox" horizontal label="Category">
        <DropdownStepper variant="kolbox" value={current.sub} options={type.subs} onChange={(s) => onPick?.(firstOf(s))}
          onStep={(d) => onPick?.(firstOf(next(type.subs, current.sub, d)))} prevLabel="Previous category" nextLabel="Next category" />
      </LabeledControl>
      <LabeledControl variant="kolbox" horizontal label={mixedLabel('Preset', mixed)}>
        <DropdownStepper variant="kolbox" value={current.id} options={inSub.map((p) => ({ value: p.id, label: p.label }))} onChange={(id) => onPick?.(list.find((p) => p.id === id))}
          onStep={(d) => onPick?.(next(inSub, inSub.find((p) => p.id === current.id) ?? inSub[0], d))} prevLabel="Previous preset" nextLabel="Next preset" />
      </LabeledControl>
    </>
  )
}

/* the comp's elements: tick, number, text, group tag, duplicate, delete (never the last); Group and Ungroup for ticked
   rows; Add element and move the selection up or down */
function ElementList({ insts, idx, onSelect, marked, onMark, onGroup, onUngroup, onAdd, onDuplicate, onRemove, onMove }) {
  const groupIds = [...new Set(insts.map((x) => x.group).filter(Boolean))]
  return (
    <>
      <div className="flex flex-col">
        {insts.map((ins, i) => {
          const tag = groupTag(ins.group, groupIds)
          return (
            <div key={ins.id ?? i} onClick={() => onSelect?.(i)}
              className={`flex h-(--kol-kolbox-ctl) cursor-pointer items-center gap-1 rounded-[var(--kol-radius-4)] pr-1 ${LABEL} ${i === idx ? 'bg-ui-field text-surface-on-primary' : 'text-oq-64 hover:bg-(--kol-fg-04) hover:text-surface-on-primary'}`}>
              <span onClick={(e) => e.stopPropagation()} className="contents"><ToggleCheckbox variant="kolbox" aria-label={`Mark element ${i + 1}`} checked={marked.includes(ins.id)} onChange={() => onMark?.(ins.id)} /></span>
              <span className={`w-4 shrink-0 ${META} text-oq-64`}>{i + 1}</span>
              <span className="min-w-0 flex-1 truncate">{ins.text || '—'}</span>
              {tag && <span className={`shrink-0 ${META} text-oq-64`}>grp {tag}</span>}
              <Button variant="kolbox" iconOnly="copy" aria-label="Duplicate element" onClick={(e) => { e.stopPropagation(); onDuplicate?.(i) }} />
              <span className={insts.length <= 1 ? 'invisible pointer-events-none' : 'contents'} aria-hidden={insts.length <= 1 || undefined}>
                <Button variant="kolbox" iconOnly="x" aria-label="Delete element" onClick={(e) => { e.stopPropagation(); onRemove?.(i) }} />
              </span>
            </div>
          )
        })}
      </div>
      {marked.length > 0 && (
        <ButtonGroup layout="grid">
          {marked.length >= 2 && <Button variant="kolbox" tone="secondary" onClick={onGroup}>Group</Button>}
          <Button variant="kolbox" tone="secondary" onClick={onUngroup}>Ungroup</Button>
        </ButtonGroup>
      )}
      <div className="flex items-center gap-1">
        <Button variant="kolbox" tone="secondary" className="min-w-0 flex-1" iconLeft="plus" onClick={onAdd}>Add element</Button>
        <span className={idx <= 0 ? 'invisible pointer-events-none' : 'contents'} aria-hidden={idx <= 0 || undefined}>
          <Button variant="kolbox" iconOnly="chevron-down" className="rotate-180" aria-label="Move element up" onClick={() => onMove?.(-1)} />
        </span>
        <span className={idx >= insts.length - 1 ? 'invisible pointer-events-none' : 'contents'} aria-hidden={idx >= insts.length - 1 || undefined}>
          <Button variant="kolbox" iconOnly="chevron-down" aria-label="Move element down" onClick={() => onMove?.(1)} />
        </span>
      </div>
    </>
  )
}

/* one knob as its control: a colour row, a dropdown, a slider over the knob's range; a bound knob reads "animated" */
function KineticKnob({ knob: k, picker }) {
  const label = mixedLabel(k.label, k.mixed)
  if (k.type === 'color') {
    return <LabeledControl variant="kolbox" horizontal label={label}><ColorInputRow variant="kolbox" picker={picker} label={k.label} value={k.value} resolved={k.resolved} onChange={k.onChange} /></LabeledControl>
  }
  if (k.type === 'select') {
    return <LabeledControl variant="kolbox" horizontal label={label}><Dropdown variant="kolbox" className="min-w-0 flex-1" options={(k.options ?? []).map((o) => ({ value: String(o.value), label: String(o.label) }))} value={String(k.value ?? '')} onChange={k.onChange} /></LabeledControl>
  }
  const dec = decimals(k.step)
  const num = typeof k.value === 'number' ? k.value : k.min
  return (
    <LabeledControl variant="kolbox" horizontal label={label}>
      {k.bound
        ? <span className={`flex-1 px-1 ${HELP} text-oq-64 italic`}>animated</span>
        : <Slider variant="kolbox" readout="input" className="min-w-0 flex-1" min={k.min} max={k.max} step={k.step ?? 1} value={dec ? Number(num.toFixed(dec)) : num} aria-label={k.label} onChange={k.onChange} />}
    </LabeledControl>
  )
}

/* OpenType: a multi pick that stays open; each row toggles its feature; the field shows the count */
function OpenTypeMenu({ features = [], value = {}, onToggle }) {
  const ref = useRef(null)
  const [open, setOpen] = useState(false)
  const picked = useRef(false)
  const count = features.filter((f) => value[f.tag]).length
  return (
    <>
      <Button variant="kolbox" ref={ref} tone="secondary" className="w-full justify-between" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        {count ? `${count} feature${count > 1 ? 's' : ''}` : 'None'}
      </Button>
      <Menu variant="kolbox"
        anchor={ref}
        open={open}
        aria-label="OpenType"
        minWidth={ref.current?.offsetWidth}
        groups={[features.map((f) => ({ label: f.label, value: f.tag, check: !!value[f.tag] }))]}
        onSelect={(row) => { picked.current = true; onToggle?.(row.value, !value[row.value]) }}
        onClose={() => { if (picked.current) { picked.current = false; return } setOpen(false) }}
      />
    </>
  )
}

/* the custom arrangement's points: each a handle in the path's 0 to 1 box, dragged, the path written once on release;
   Add and Remove point */
function CustomPathPoints({ points = [], onPoints }) {
  const [moving, setMoving] = useState(null)
  const shown = moving ?? points
  const box = useRef(null)
  const down = (i) => (e) => {
    if (e.button !== 0) return
    e.preventDefault()
    const r = box.current.getBoundingClientRect()
    let live = shown
    const at = (ev) => [Math.round(Math.min(1, Math.max(0, (ev.clientX - r.left) / r.width)) * 100) / 100, Math.round(Math.min(1, Math.max(0, (ev.clientY - r.top) / r.height)) * 100) / 100]
    const move = (ev) => { live = live.map((p, j) => (j === i ? at(ev) : p)); setMoving(live) }
    const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); setMoving(null); if (live !== shown) onPoints?.(live) }
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up)
  }
  return (
    <div className="flex flex-col gap-2">
      <svg ref={box} viewBox="0 0 100 100" preserveAspectRatio="none" aria-label={`Path, ${shown.length} points`} className="h-24 w-full touch-none overflow-visible rounded-[var(--kol-radius-4)] bg-ui-field" data-path-points>
        <polyline points={shown.map(([x, y]) => `${x * 100},${y * 100}`).join(' ')} fill="none" stroke="var(--kol-oq-64)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="pointer-events-none relative -mt-26 h-24 w-full">
        {shown.map(([x, y], i) => (
          <span key={i} onPointerDown={down(i)} data-path-point={i} aria-label={`Point ${i + 1}`}
            className="pointer-events-auto absolute size-2.5 -translate-1/2 cursor-grab rounded-full bg-accent-primary active:cursor-grabbing" style={{ left: `${x * 100}%`, top: `${y * 100}%` }} />
        ))}
      </div>
      <ButtonGroup layout="grid">
        <Button variant="kolbox" tone="secondary" onClick={() => onPoints?.([...shown, [0.5, 0.5]])}>Add point</Button>
        {shown.length > 2 && <Button variant="kolbox" tone="secondary" onClick={() => onPoints?.(shown.slice(0, -1))}>Remove point</Button>}
      </ButtonGroup>
    </div>
  )
}

/* the one flat bindable prop: every morph-on element's blend, 0 to 1 */
function MorphBlend({ value = 0.5, bound, onChange }) {
  return (
    <LabeledControl variant="kolbox" horizontal label="Morph blend">
      {bound
        ? <span className={`flex-1 px-1 ${HELP} text-oq-64 italic`}>animated</span>
        : <Slider variant="kolbox" readout="input" className="min-w-0 flex-1" min={0} max={1} step={0.01} value={Number(value.toFixed(2))} aria-label="Morph blend" onChange={onChange} />}
    </LabeledControl>
  )
}
