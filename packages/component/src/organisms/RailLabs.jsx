import Button from '../atoms/Button.jsx'
import ButtonGroup from '../molecules/ButtonGroup.jsx'
import Dropdown from '../molecules/Dropdown.jsx'
import LabeledControl from '../molecules/LabeledControl.jsx'
import Slider from '../molecules/Slider.jsx'
import StepList from '../molecules/StepList.jsx'
import { Tooltip } from '../utilities/Popover.jsx'
import { LabeledControlSection } from './SettingsPanel.jsx'

/* taxonomy-ok: organism — a labs rail's sections: Soft Forms' forms and a camera's poses */
/**
 * RailLabs — two sections of an editor labs rail, from kol-fxr's `editor/labs/Parts.jsx` (kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 3.17), word for word. The host keeps the forms, the camera and every write.
 *
 *   RailForms        Soft Forms' Forms: the list (StepList `variant="labs"`, the topmost form first), Add form, Edit
 *                    forms on canvas, the selected form's Type and rows, Randomize forms and Rearrange.
 *                    `rows` `[{ label }]` in list order; `active` the lit row (-1 none); `onSelect(row)`,
 *                    `onMove(from, to)`, `onDuplicate(row)` and `onAdd` (left out at the most forms), `onDelete(row)`
 *                    (left out at the fewest), `onEdit` (left out: no Edit button); `selected` null or
 *                    `{ types, type, onType, controls: [{ key, label, min, max, step, value }], onControl(key, value) }`;
 *                    `rolls` `{ color, transform, scale, animation, rearrange }`.
 *   RailCameraPoses  three pose slots (a press recalls a saved one or saves an empty one, Shift saves over) and Reset.
 *                    `slots` three, null for an empty one (none drawn when `poses` is false); `onSave(i)`, `onRecall(i)`,
 *                    `onReset`; `header` titles the section Camera.
 */

const LABEL = 'text-[length:var(--kol-kolbox-text)] leading-[var(--kol-kolbox-text-lh)] tracking-[var(--kol-kolbox-text-ls)] font-[var(--kol-kolbox-label-weight,500)]'
const SECTION = 'text-[length:var(--kol-kolbox-text)] leading-[var(--kol-kolbox-text-lh)] tracking-[var(--kol-kolbox-text-ls)] font-[var(--kol-kolbox-title-weight,500)]'
const EDIT_FORMS_TIP = 'Edit forms on the canvas (click to select, drag to move, corners to scale, knob to rotate)'

export function RailForms({ rows = [], active = -1, onSelect, onMove, onDuplicate, onDelete, onAdd, onEdit, selected, rolls = {} }) {
  const items = rows.map((r, d) => ({
    id: d,
    label: r.label,
    actions: [
      ...(onDuplicate ? [{ icon: 'copy', label: 'Duplicate form', onClick: () => onDuplicate(d) }] : []),
      ...(onDelete ? [{ icon: 'trash', label: 'Delete form', onClick: () => onDelete(d) }] : []),
    ],
  }))
  return (
    <LabeledControlSection variant="editor" label="Forms">
      <StepList variant="labs" items={items} activeIndex={active} onSelect={onSelect} onMove={onMove} />
      {onAdd && <Button variant="kolbox" tone="secondary" iconLeft="plus" className="w-full" onClick={onAdd}>Add form</Button>}
      {onEdit && <Button variant="kolbox" tone="secondary" className="w-full" aria-label={EDIT_FORMS_TIP} onClick={onEdit}>Edit forms on canvas</Button>}
      {selected && (
        <div className="flex flex-col gap-2 pt-1">
          <span className={`${SECTION} text-surface-on-primary`}>Selected form</span>
          <LabeledControl variant="kolbox" horizontal label="Type">
            <Dropdown variant="kolbox" className="min-w-0 flex-1" options={selected.types} value={selected.type} onChange={selected.onType} />
          </LabeledControl>
          {selected.controls.map((c) => (
            <LabeledControl variant="kolbox" horizontal key={c.key} label={c.label}>
              <Slider variant="kolbox" readout="input" className="min-w-0 flex-1" min={c.min} max={c.max} step={c.step} value={c.value} aria-label={c.label} onChange={(v) => selected.onControl(c.key, v)} />
            </LabeledControl>
          ))}
        </div>
      )}
      <span className={`pt-1 ${LABEL} text-oq-64`}>Randomize forms</span>
      <ButtonGroup layout="grid">
        <Button variant="kolbox" tone="secondary" onClick={rolls.color}>Color</Button>
        <Button variant="kolbox" tone="secondary" onClick={rolls.transform}>Transform</Button>
        <Button variant="kolbox" tone="secondary" onClick={rolls.scale}>Scale</Button>
        <Button variant="kolbox" tone="secondary" onClick={rolls.animation}>Animation</Button>
      </ButtonGroup>
      <Button variant="kolbox" tone="secondary" className="w-full" onClick={rolls.rearrange}>Rearrange</Button>
    </LabeledControlSection>
  )
}

export function RailCameraPoses({ slots = [null, null, null], poses = true, onSave, onRecall, onReset, header = false }) {
  const row = (
    <div className="flex items-center gap-1" data-camera-poses>
      {poses && slots.map((s, i) => {
        const tip = s ? 'Recall pose (shift-click = overwrite)' : 'Save pose'
        return (
          <Tooltip variant="kolbox" key={i} label={tip}>
            <Button variant="kolbox" tone="ghost" pressed={!!s} aria-label={tip} onClick={(e) => ((e.shiftKey || !s) ? onSave?.(i) : onRecall?.(i))}>{i + 1}</Button>
          </Tooltip>
        )
      })}
      <Button variant="kolbox" tone="secondary" className="ml-auto" onClick={onReset}>Reset</Button>
    </div>
  )
  return header ? <LabeledControlSection variant="editor" label="Camera">{row}</LabeledControlSection> : <LabeledControlSection variant="editor">{row}</LabeledControlSection>
}
