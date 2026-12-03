import { useState } from 'react'
import { Button, ButtonGroup, ModalDialog, LabeledControl, Slider, TabsRow, SummaryLine, LabeledControlSection, SettingsGrid } from '@kolkrabbi/kol-component'

export const stage = 'md'

export const variants = ['default', 'settings']

export default function ModalDialogPreview({ variant = 'default' }) {
  if (variant === 'settings') return <SettingsWindow />
  return <DefaultDialog />
}

function DefaultDialog() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button size="sm" onClick={() => setOpen(true)}>Open dialog</Button>
      <ModalDialog open={open} onClose={() => setOpen(false)} title="Dialog" width={420}>
        <div className="p-5 flex flex-col gap-4">
          <p className="kol-mono-12 text-emphasis">Any content, above the page, under its floats.</p>
          <Button size="sm" onClick={() => setOpen(false)}>Close</Button>
        </div>
      </ModalDialog>
    </>
  )
}

/* settings (plan-2026-11-05-float-editor W7.1, his 12:2282): the generator settings window — sections left, the body, the preview column */
function SettingsWindow() {
  const [open, setOpen] = useState(false)
  const [section, setSection] = useState('stripe')
  const [dir, setDir] = useState('rows')
  const [count, setCount] = useState(48)
  const sections = [{ key: 'field', label: 'Field', state: 'Radial' }, { key: 'ramp', label: 'Ramp', state: 'Continuous' }, { key: 'stripe', label: 'Stripe Array', state: `${count} rows` }]
  return (
    <>
      <Button size="sm" onClick={() => setOpen(true)}>Open settings</Button>
      <ModalDialog variant="settings" open={open} onClose={() => setOpen(false)} title="Stripe Array" kind="Generate"
        sections={sections} section={section} onSection={setSection}
        aside={<p className="text-[10px] text-oq-64">Preview column</p>}
        footer={<ButtonGroup align="right" className="flex-1"><Button size="sm" onClick={() => setOpen(false)}>Apply</Button></ButtonGroup>}>
        <LabeledControlSection variant="settings" label="Layout" end="Placement and rhythm" divided>
          <SettingsGrid>
            <LabeledControl label="Direction"><TabsRow size="xs" tabs={[{ value: 'rows', label: 'Rows' }, { value: 'columns', label: 'Columns' }]} value={dir} onChange={setDir} ariaLabel="Direction" className="w-full [&>*]:flex-1" /></LabeledControl>
            <LabeledControl label="Count"><Slider readout="input" value={count} onChange={setCount} min={1} max={120} step={1} aria-label="Count" /></LabeledControl>
          </SettingsGrid>
        </LabeledControlSection>
      </ModalDialog>
    </>
  )
}
