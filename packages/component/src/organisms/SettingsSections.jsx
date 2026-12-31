import { useEffect, useRef } from 'react'
import { LabeledControlSection } from './SettingsPanel.jsx'
import { warnOnce } from '../atoms/buttonOldNames.jsx'
import Switch from '../atoms/Switch.jsx'
import MenuDropdown from '../molecules/MenuDropdown.jsx'
import LabeledControl from '../molecules/LabeledControl.jsx'
import useMobile from '../hooks/useMobile.js'
import { Tooltip } from '../utilities/Popover.jsx'
import ControlGroup from '../molecules/ControlGroup.jsx'
import ControlSlider from '../molecules/ControlSlider.jsx'
import Kbd, { KbdKeys } from '../atoms/Kbd.jsx'

const isText = (v) => typeof v === 'string' || typeof v === 'number'
const textValue = (v) => <span className="kol-mono-12 text-body">{v}</span>
const notes = (note) => (Array.isArray(note) ? note : [note]).map((n, i) => <p key={i} className="kol-mono-12 text-meta">{n}</p>)
const control = (row) => {
  if (row.type === 'key') return isText(row.value) ? <KbdKeys keys={row.value} /> : <Kbd>{row.value}</Kbd>
  if (row.type === 'choice') return <MenuDropdown className="w-full" options={row.options ?? []} value={row.value} onChange={row.onChange} ariaLabel={row.ariaLabel ?? (typeof row.label === 'string' ? row.label : undefined)} />
  if (row.type === 'switch') return (
    <Tooltip label={row.disabledHint} disabled={!row.disabled || !row.disabledHint}>
      <Switch size="sm" checked={!!row.on} onChange={row.onChange} disabled={row.disabled} aria-label={row.ariaLabel ?? (typeof row.label === 'string' ? row.label : undefined)} />
    </Tooltip>
  )
  if (row.type === 'slider') return <ControlGroup className="w-full" chars={row.displayWidth ?? 3} preset="rail" min={row.min} max={row.max} step={row.step} value={row.value} onChange={row.onChange} formatValue={row.formatValue} defaultValue={row.defaultValue} disabled={row.disabled} aria-label={row.ariaLabel ?? (typeof row.label === 'string' ? row.label : undefined)}><ControlSlider /></ControlGroup>
  if (row.render) return row.render()
  return isText(row.value) ? textValue(row.value) : row.value
}
const rowAlign = (row, fallback) => row.align ?? (row.type === 'choice' || row.type === 'slider' ? 'fill' : fallback)

/**
 * SettingsSections: settings rows AS DATA, rendered once.
 *
 * The one component a consumer grabs for a settings body (user, 2026-09-03:
 * *"lets normalise a component they can grab"*). The estate had the PIECES:
 * `LabeledControlSection` for the eyebrow-headed section, `LabeledControl` for the
 * 160px label column: and every surface looped over them itself: kol-fxr's
 * `AppSettingsSections`, the settings page, the drawer, the shortcuts sheet.
 * Four hand-written loops over one anatomy is how the sheet ended up with a
 * plain `text-meta` heading and `fg-96` combos while the page two clicks away
 * had eyebrows and `fg-32`.
 *
 * THE SECTIONS ARE A VALUE, so one declaration feeds every frame that shows
 * them: the page, the drawer over what you are looking at, and a sheet:
 *
 *   const sections = [
 *     { label: 'Canvas', rows: [
 *       { label: 'Default aspect', render: () => <MenuDropdown className="w-full" … /> },
 *       { label: 'Autoplay',       render: () => <Switch size="sm" … /> },
 *     ] },
 *   ]
 *
 *   <SettingsPanel open={open} onClose={close}><SettingsSections sections={sections} /></SettingsPanel>
 *   <SettingsScaffold renderContent={() => <SettingsSections sections={visible} />} />
 *
 * A row is `{ label, render, align?, id? }`: `render` returns the control, so
 * the CONTROL stays the consumer's and this owns only the anatomy. A row may
 * also carry a plain `value` instead of `render` when the right cell is just
 * text (a keyboard combo, a version string), which is what lets the shortcuts
 * sheet and the settings page's shortcut block be the same call.
 *
 * TYPED ROWS (user 2026-10-24, on FXR's rail drawing its own sunken dropdown beside the reference's: *"we are literally
 * avoiding this custom per repo shit"*): a row names its CONTROL as data and this draws it, `{ type: 'choice', options,
 * value, onChange, ariaLabel? }` is a `MenuDropdown`, `{ type: 'switch', on, onChange, disabled?, disabledHint? }` a
 * `Switch`, `{ type: 'key', value }` the value a `Kbd` (a shortcut), `{ type: 'slider', min, max, step, value, onChange }` a `ControlSlider` (review 2, 2026-10-25), in
 * the surface's tone, never the consumer's. The Hub's rail takes typed rows and refuses `render`.
 *
 * `divided` puts the hairline above a section: pass it on EVERY section, the
 * first included: the rule is `.kol-section--divided + .kol-section--divided`,
 * so the first draws nothing and skipping it just costs the next its line.
 *
 * @param {Array<{label?: string, note?: string|string[], rows?: Array<{label: ReactNode, type?: 'choice'|'switch'|'slider', options?: Array, value?: ReactNode, on?: boolean, onChange?: Function, min?: number, max?: number, step?: number, formatValue?: Function, defaultValue?: number, displayWidth?: number, render?: Function, hint?: string, align?: string, labelWidth?: number|'auto', text?: boolean, stack?: boolean, id?: string}>, rowGap?: number}>} sections - The settings body, in order (`hint` → SettingsRow's hint; `stack` → SettingsRow's stack, the label over the value; `note` a sentence or two under the eyebrow; a string `value` is drawn in the DS's mono-12 and sits on the baseline; `type: 'choice'` / `'switch'` / `'slider'` rows are drawn here, a slider is the DS Slider across the value column, fluid track + the Input readout at `displayWidth` chars (3, `preset="rail"`), its label column 80 unless set; `min` · `max` · `step` · `value` · `onChange`)
 * @param {boolean} [divided=false] - Hairline above each section
 * @param {number|'auto'} [labelWidth] - Default label column for every row: `'auto'` makes the label yield and the control hug, which is what a narrow column or a nowrap value needs
 * @param {string} [align] - Default row alignment passed to `LabeledControl`
 * @param {string} [className] - Extra classes on the wrapper
 */
export default function SettingsSections({ sections = [], divided = false, labelWidth, align, className = '' }) {
  const mobile = useMobile()
  const root = useRef(null)
  useEffect(() => { if (root.current?.closest('.kol-rail--docked')) warnOnce('SettingsSections:docked', 'SettingsSections: the settings window\'s rows in a docked Rail. A rail\'s sections are LabeledControlSections') }, [])
  return (
    <div ref={root} className={`kol-settings-sections flex flex-col gap-6 ${className}`.trim()}>
      {sections.map((sec, i) => (
        <LabeledControlSection key={sec.id ?? `${i}:${sec.label ?? ''}`} label={sec.label} divided={divided} rowGap={sec.rowGap ?? (sec.rows?.length && sec.rows.every((r) => r.type === 'switch') ? 1 : undefined)}>
          {sec.note != null && notes(sec.note)}
          {(sec.rows ?? []).map((row, j) => (
            <LabeledControl
              key={row.id ?? row.label ?? j}
              label={row.label}
              hint={row.hint}
              align={row.stack ? 'fill' : rowAlign(row, align) ?? 'end'}
              labelWidth={row.labelWidth ?? labelWidth ?? (row.type === 'slider' ? (mobile ? 'max-content' : 80) : undefined)}
              text={row.text ?? (!row.render && !row.type && isText(row.value))}
              horizontal={!row.stack}
            >
              {control(row)}
            </LabeledControl>
          ))}
        </LabeledControlSection>
      ))}
    </div>
  )
}
