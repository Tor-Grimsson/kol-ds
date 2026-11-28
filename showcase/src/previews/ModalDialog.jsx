import { useState } from 'react'
import { Button, ButtonGroup, ModalDialog, ModalProvider, useModal, LabeledControl, Slider, TabsRow, SummaryLine, LabeledControlSection, SettingsGrid } from '@kolkrabbi/kol-component'

export const stage = 'md'

export const variants = ['default', 'settings', 'kolbox', 'folio']

export default function ModalDialogPreview({ variant = 'default' }) {
  if (variant === 'settings') return <SettingsWindow />
  if (variant === 'kolbox') return <KolboxWindow />
  if (variant === 'folio') return <FolioWindow />
  return <DefaultDialog />
}

/* folio (Folio batch B): Folio's dialog on its dim, in a box here so it stays in the preview */
function FolioWindow() {
  const [open, setOpen] = useState(true)
  return (
    <div data-folio-theme="light" className="relative flex h-[420px] w-full items-center justify-center bg-(--kol-folio-paper) font-(family-name:--kol-font-family-float) leading-[1.21] text-(--kol-folio-ink)" style={{ transform: 'translateZ(0)' }}>
      <Button onClick={() => setOpen(true)}>Open dialog</Button>
      <ModalDialog variant="folio" open={open} onClose={() => setOpen(false)} title="New document" width={480}>
        <p className="kol-folio-body p-[24px]">Any content, under Folio's header.</p>
      </ModalDialog>
    </div>
  )
}

/* kolbox (W31.2 batch 4): the window on the dim, and a confirm from ModalProvider variant="kolbox" */
function KolboxAsk() {
  const { confirm } = useModal()
  return <Button variant="kolbox" onClick={() => confirm('Restore your last canvas?', { okLabel: 'Restore', cancelLabel: 'New file' })}>Open confirm</Button>
}
function KolboxWindow() {
  const [open, setOpen] = useState(false)
  return (
    <div className="flex gap-3">
      <Button variant="kolbox" onClick={() => setOpen(true)}>Open window</Button>
      <ModalDialog variant="kolbox" open={open} onClose={() => setOpen(false)} title="Export"
        footer={<><Button variant="kolbox" onClick={() => setOpen(false)}>Cancel</Button><Button variant="kolbox" tone="primary" onClick={() => setOpen(false)}>Export</Button></>}>
        <p className="kol-kolbox-help px-4 pb-4 text-oq-64">Any content, in the kolbox shell.</p>
      </ModalDialog>
      <ModalProvider variant="kolbox"><KolboxAsk /></ModalProvider>
    </div>
  )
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
