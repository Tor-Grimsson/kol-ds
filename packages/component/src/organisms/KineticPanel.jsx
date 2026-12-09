import { Fragment } from 'react'
import BezierPathEditor from '../atoms/BezierPathEditor.jsx'
import Button from '../atoms/Button.jsx'
import Textarea from '../atoms/Textarea.jsx'
import ToggleCheckbox from '../atoms/ToggleCheckbox.jsx'
import ButtonGroup from '../molecules/ButtonGroup.jsx'
import Dropdown from '../molecules/Dropdown.jsx'
import LabeledControl from '../molecules/LabeledControl.jsx'
import { Menu } from '../molecules/Menu.jsx'
import Slider from '../molecules/Slider.jsx'
import { Tooltip } from '../utilities/Popover.jsx'
import { SettingsRow } from './SettingsPanel.jsx'

/**
 * KineticPanel — A kinetic type layer's controls. kol-fxr's kinetic panel (`editor/compose/inspectors/KineticPanel.jsx`),
 * lifted 2026-12-09 (plan-2026-12-08-ds-owns-the-ui 3.2). Drawn here; the comp, its presets, knobs, rolls, groups and
 * motion stack stay the app's and arrive as props.
 *
 *   tab           'generate' | 'labs-effect' | 'style' | 'anim'; tabStrip, picker: nodes drawn first (the app's strip
 *                 and its preset picker)
 *   size          the controls' size; labelWidth the rows' label column
 *   elements      the comp's instances [{ id, text, group }]; selected (index); marked (ids ticked for Group);
 *                 onSelect(i), onMark(id), onGroup(), onUngroup(), onAdd(), onDuplicate(i), onRemove(i), onMove(delta),
 *                 onEditOnCanvas(); onText(text) writes the selected element's text
 *   theme         { options, value, invert, onChange(id, invert) }
 *   textColor     { value, onChange }; renderColor({ label, value, onChange }) draws a colour row (the app's field)
 *   rolls         { onPreset, onRandomise(tabs | null), onReset, onColor, onAllElements }; seed: a node under them
 *   motion        { count (extra layers), selected, onSelect(i), onAdd(), onRemove() }
 *   knobs         the tab's knobs [{ key, label, section, type: 'color' | 'select' | 'range', value, options, min, max,
 *                 step, bound, onChange(v), animate (a node beside the slider) }]
 *   openType      { features: [{ tag, label }], value: { tag: on }, onToggle(tag, on) }, drawn before the `arrangement` knob
 *   path          { points: [[x, y]], aspect, onPoints(points) }, drawn after the `showPath` knob; null hides it
 *   morphBlend    { value, bound, onChange, animate } on the Motion tab; null hides it
 */
export default function KineticPanel({
  tab, tabStrip, picker, size, labelWidth,
  elements = [], selected = 0, marked = [], onSelect, onMark, onGroup, onUngroup, onAdd, onDuplicate, onRemove, onMove, onEditOnCanvas, onText,
  theme = {}, textColor = {}, renderColor, rolls = {}, seed, motion = {}, knobs = [], openType, path, morphBlend,
}) {
  const idx = Math.min(selected, Math.max(0, elements.length - 1))
  const selInst = elements[idx]
  const generate = tab === 'generate' || tab === 'labs-effect'

  return (
    <>
      {/* the strip first */}
      {tabStrip}

      {picker}

      {/* ELEMENTS ON GENERATE ONLY: Style and Animation act on the element picked here, and say which */}
      {generate ? (
      <div className="flex flex-col gap-1">
        <span className="kol-eyebrow text-body">Elements</span>
        <ElementList size={size} insts={elements} idx={idx} onSelect={onSelect} marked={marked} onMark={onMark} onGroup={onGroup} onUngroup={onUngroup}
          onAdd={onAdd} onDuplicate={onDuplicate} onRemove={onRemove} onMove={onMove} />
        <Button aria-label="Edit elements on the canvas (click to select, drag to move, corners to scale)"
          tone="primary" size={size} className="w-full" onClick={() => onEditOnCanvas?.()}
        >
          Edit on canvas
        </Button>
      </div>
      ) : elements.length > 1 && (
        <span className="kol-helper-12 text-meta truncate">Element {idx + 1}, {selInst?.text || '—'}</span>
      )}

      {generate && (
        <>
          {/* a textarea cannot share a line: label above, uppercased at render */}
          <LabeledControl label={'Text'.toUpperCase()}>
            <Textarea
              variant="filled" size={size} rows={2} axis="y"
              value={selInst?.text ?? ''}
              onChange={(e) => onText?.(e.target.value)}
            />
          </LabeledControl>
          <div className="flex flex-col gap-2">
            <SettingsRow label="Theme" align="fill" labelWidth={labelWidth}>
              <Dropdown
                variant="subtle" size={size} className="w-full"
                options={theme.options ?? []}
                value={theme.value}
                onChange={(id) => theme.onChange?.(id, !!theme.invert)}
              />
            </SettingsRow>
            <SettingsRow label="Invert" align="fill" labelWidth={labelWidth}>
              <ButtonGroup layout="joined" size={size} className="w-full"
                options={[{ value: 'off', label: 'Off' }, { value: 'on', label: 'On' }]}
                value={theme.invert ? 'on' : 'off'}
                onChange={(v) => theme.onChange?.(theme.value, v === 'on')}
              />
            </SettingsRow>
          </div>
          {renderColor?.({ label: 'Text color', value: textColor.value, onChange: textColor.onChange })}
          <Button tone="primary" size={size} className="w-full" onClick={rolls.onPreset}>Randomize preset</Button>
          <div className="flex gap-2">
            <Button tone="primary" size={size} className="flex-1 min-w-0" onClick={() => rolls.onRandomise?.(null)}>Randomize all</Button>
            <Tooltip label="Reset to defaults"><Button tone="primary" size={size} iconOnly="refresh" aria-label="Reset to defaults" onClick={rolls.onReset} className="shrink-0" /></Tooltip>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button tone="primary" size={size} onClick={rolls.onColor}>Color</Button>
            <Button tone="primary" size={size} onClick={() => rolls.onRandomise?.(['style'])}>Type</Button>
            <Button tone="primary" size={size} onClick={() => rolls.onRandomise?.(['anim'])}>Motion</Button>
            <Button tone="primary" size={size} onClick={rolls.onAllElements}>All elements</Button>
          </div>
          {seed}
        </>
      )}

      {tab === 'anim' && (
        <MotionStack size={size} count={motion.count ?? 0} mIdx={motion.selected ?? 0} onSelect={motion.onSelect} onAdd={motion.onAdd} onRemove={motion.onRemove} />
      )}

      {tab !== 'generate' && knobs.map((k, i) => (
        <Fragment key={k.key}>
          {/* OpenType features sit between the Axes and Arrangement sections, injected at the arrangement anchor */}
          {k.key === 'arrangement' && openType && (
            <>
              <span className="kol-eyebrow text-body">OpenType</span>
              <OpenTypeMenu size={size} features={openType.features} value={openType.value ?? {}} onToggle={openType.onToggle} />
            </>
          )}
          {k.section && k.section !== knobs[i - 1]?.section && (
            <span className="kol-eyebrow text-body">{k.section}</span>
          )}
          <KineticKnob knob={k} size={size} labelWidth={labelWidth} renderColor={renderColor} />
          {/* the custom arrangement's point editor, anchored under the arrangement toggles */}
          {k.key === 'showPath' && path && <CustomPathPoints size={size} {...path} />}
        </Fragment>
      ))}

      {tab === 'anim' && morphBlend && <MorphBlendKnob labelWidth={labelWidth} {...morphBlend} />}
    </>
  )
}

/* short group tag (a, b, c) so grouped rows read as a set */
const groupTag = (gid, groups) => (gid ? String.fromCharCode(97 + (groups.indexOf(gid) % 26)) : null)

/* the comp's instances as selectable rows: click selects, per-row duplicate and remove, footer Add and up and down move
   the selection. The last element cannot be removed. Tick boxes mark rows for Group and Ungroup; grouped rows show a tag. */
function ElementList({ size, insts, idx, onSelect, marked, onMark, onGroup, onUngroup, onAdd, onDuplicate, onRemove, onMove }) {
  const groupIds = [...new Set(insts.map((x) => x.group).filter(Boolean))]
  return (
    <>
      <div className="flex flex-col gap-1">
        {insts.map((ins, i) => {
          const tag = groupTag(ins.group, groupIds)
          return (
            <div
              key={ins.id ?? i}
              onClick={() => onSelect?.(i)}
              className={`flex items-center gap-2 pl-2 pr-1 py-1 rounded cursor-pointer kol-helper-12 ${
                i === idx
                  ? 'bg-(--kol-ui-field) text-emphasis'
                  : 'text-body hover:bg-(--kol-ui-field) hover:text-emphasis'
              }`}
            >
              <span onClick={(e) => e.stopPropagation()} className="shrink-0" style={{ lineHeight: 0 }}>
                <ToggleCheckbox checked={marked.includes(ins.id)} onChange={() => onMark?.(ins.id)} />
              </span>
              <span className="kol-helper-10 text-meta shrink-0">{i + 1}</span>
              <span className="truncate flex-1 min-w-0">{ins.text || '—'}</span>
              {tag && <span className="shrink-0 kol-helper-10 text-meta">grp {tag}</span>}
              <Tooltip label="Duplicate element"><Button
                tone="ghost" size={size} quiet iconOnly="copy" iconSize={12}
                aria-label="Duplicate element"
                onClick={(e) => { e.stopPropagation(); onDuplicate?.(i) }}
              /></Tooltip>
              <span className={(insts.length <= 1) ? 'invisible pointer-events-none' : 'contents'} aria-hidden={(insts.length <= 1) || undefined}><Tooltip label="Delete element"><Button
                tone="ghost" size={size} quiet iconOnly="x" iconSize={10}
                aria-label="Delete element"
                onClick={(e) => { e.stopPropagation(); onRemove?.(i) }}
              /></Tooltip></span>
            </div>
          )
        })}
      </div>
      {marked.length > 0 && ( /* not drawn when it cannot act */
        <div className="grid grid-cols-2 gap-1">
          {marked.length >= 2 && (
            <Button tone="primary" size={size} onClick={onGroup}>
              Group
            </Button>
          )}
          <Button tone="primary" size={size} onClick={onUngroup}>
            Ungroup
          </Button>
        </div>
      )}
      <div className="flex items-center gap-1">
        <Button tone="primary" size={size} className="flex-1" iconLeft="plus" iconSize={12} onClick={onAdd}>
          Add element
        </Button>
        <span className={(idx <= 0) ? 'invisible pointer-events-none' : 'contents'} aria-hidden={(idx <= 0) || undefined}><Tooltip label="Move element up"><Button
          tone="ghost" size={size} quiet iconOnly="chevron-down" className="rotate-180"
          aria-label="Move element up"
          onClick={() => onMove?.(-1)}
        /></Tooltip></span>
        <span className={(idx >= insts.length - 1) ? 'invisible pointer-events-none' : 'contents'} aria-hidden={(idx >= insts.length - 1) || undefined}><Tooltip label="Move element down"><Button
          tone="ghost" size={size} quiet iconOnly="chevron-down"
          aria-label="Move element down"
          onClick={() => onMove?.(1)}
        /></Tooltip></span>
      </div>
    </>
  )
}

/* one knob as the matching control: a colour row, a dropdown, or a slider with the app's animate node beside it; a
   bound knob reads "animated" */
function KineticKnob({ knob: k, size, labelWidth, renderColor }) {
  if (k.type === 'color') return renderColor?.({ label: k.label, value: k.value, onChange: k.onChange }) ?? null
  if (k.type === 'select') {
    return (
      <SettingsRow label={k.label} align="fill" labelWidth={labelWidth}>
        <Dropdown variant="subtle" size={size} className="w-full" options={k.options ?? []} value={k.value} onChange={k.onChange} />
      </SettingsRow>
    )
  }
  return (
    <SettingsRow label={k.label} align="fill" labelWidth={labelWidth}>
      <div className="flex flex-1 items-center gap-2">
        <div className="flex-1 min-w-0">
          {k.bound
            ? <div className="kol-helper-12 text-meta italic px-1">animated</div>
            : <Slider min={k.min} max={k.max} step={k.step ?? 1} value={typeof k.value === 'number' ? k.value : k.min} onChange={k.onChange} displayWidth={String(k.max).length} className="flex-1" />}
        </div>
        {k.animate}
      </div>
    </SettingsRow>
  )
}

/* the motion-layer selector: a segment per layer (1 the primary, 2 and on the extras), plus add and remove */
function MotionStack({ size, count, mIdx, onSelect, onAdd, onRemove }) {
  const options = [
    { value: '0', label: '1' },
    ...Array.from({ length: count }, (_, i) => ({ value: String(i + 1), label: String(i + 2) })),
  ]
  return (
    <div className="flex flex-col gap-1">
      <span className="kol-eyebrow text-body">Motion layers</span>
      <div className="flex items-center gap-1">
        <div className="flex-1 min-w-0">
          <ButtonGroup layout="joined" size={size} value={String(mIdx)} onChange={(v) => onSelect?.(Number(v))} options={options} />
        </div>
        <Tooltip label="Add motion layer"><Button
          tone="ghost" size={size} quiet iconOnly="plus" iconSize={12}
          aria-label="Add motion layer" onClick={onAdd}
        /></Tooltip>
        <span className={(mIdx === 0) ? 'invisible pointer-events-none' : 'contents'} aria-hidden={(mIdx === 0) || undefined}><Tooltip label="Delete motion layer (the primary can only be set to None)"><Button
          tone="ghost" size={size} quiet iconOnly="x" iconSize={10}
          aria-label="Delete motion layer"
          onClick={onRemove}
        /></Tooltip></span>
      </div>
    </div>
  )
}

/* a multi-select that stays open: KOL's Menu, fused to its trigger, one row per feature with a check when on; the
   trigger shows the active count */
function OpenTypeMenu({ size, features = [], value = {}, onToggle }) {
  const count = features.filter((f) => value[f.tag]).length
  return (
    <div className="relative w-full">
      <Menu
        fused closeOnSelect={false} role="listbox" className="w-full" panelClassName="max-h-[300px] overflow-y-auto"
        items={features.map((f) => ({ key: f.tag, label: f.label, checked: !!value[f.tag], onClick: () => onToggle?.(f.tag, !value[f.tag]) }))}
        trigger={({ open, props }) => (
          <Button
            {...props}
            tone="primary" size={size} className="w-full justify-between" iconRight="chevron-down"
            aria-haspopup="listbox" aria-expanded={open}
          >
            {count ? `${count} feature${count > 1 ? 's' : ''}` : 'None'}
          </Button>
        )}
      />
    </div>
  )
}

/* the custom arrangement's points as corner nodes in a box of the layer's aspect, with add and remove */
function CustomPathPoints({ size, points = [], aspect = 1, onPoints }) {
  return (
    <div className="flex flex-col gap-2">
      <BezierPathEditor
        value={points.map(([x, y]) => ({ x, y }))}
        onChange={(pts) => onPoints?.(pts.map((p) => [Number(p.x.toFixed(3)), Number(p.y.toFixed(3))]))}
        aspect={aspect} size={size} minPoints={2} ariaLabel="Custom path points"
      />
      <div className="grid grid-cols-2 gap-2">
        <Button tone="primary" size={size} onClick={() => onPoints?.([...points, [0.5, 0.5]])}>
          Add point
        </Button>
        {points.length > 2 && ( /* not drawn when it cannot act */
          <Button tone="primary" size={size} onClick={() => onPoints?.(points.slice(0, -1))}>
            Remove point
          </Button>
        )}
      </div>
    </div>
  )
}

/* the one flat bindable prop: Morph blend, 0 to 1; bound, it reads "animated" */
function MorphBlendKnob({ labelWidth, value, bound, onChange, animate }) {
  const control = bound
    ? <div className="kol-helper-12 text-meta italic px-1">animated</div>
    : <Slider min={0} max={1} step={0.01} value={value} onChange={onChange} />
  return (
    <SettingsRow label="Morph blend" align="fill" labelWidth={labelWidth}>
      <div className="flex flex-1 items-center gap-2">
        <div className="flex-1 min-w-0">{control}</div>
        {animate}
      </div>
    </SettingsRow>
  )
}
