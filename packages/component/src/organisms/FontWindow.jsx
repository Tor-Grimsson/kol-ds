import { useState } from 'react'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import ToggleSwitch from '../atoms/ToggleSwitch.jsx'
import LabeledControl from '../molecules/LabeledControl.jsx'
import { ModalDialog } from '../molecules/Modal.jsx'
import TabsRow from '../molecules/TabsRow.jsx'
import {LabeledControlSection } from './SettingsPanel.jsx'

const TABS = [{ value: 'metrics', label: 'Metrics' }, { value: 'shape', label: 'Shape' }, { value: 'spacing', label: 'Spacing' }, { value: 'project', label: 'Project' }]

export default function FontWindow({
  onClose, tab: first = 'metrics',
  metricsRows, shapeRows, spacingRows, nibRows,
  onRandomise, onReset, target, lockOn = false, onLock, onAddNib,
  name = '', onName, defaultString = '', onDefaultString, card = '', onCard, cardPlaceholder,
}) {
  const [tab, setTab] = useState(first)
  return (
    <ModalDialog open onClose={onClose} title="Font" className="h-[656px]">
      <div className="shrink-0 px-4 pb-2"><TabsRow variant="track" fill tabs={TABS} value={tab} onChange={setTab} className="w-full" /></div>
      <div data-window="font" data-tab={tab}>
        {tab === 'metrics' && <LabeledControlSection variant="editor" label="Metrics">{metricsRows}</LabeledControlSection>}
        {tab === 'shape' && <>
          <LabeledControlSection variant="editor" label="Shape">{shapeRows}</LabeledControlSection>
          <LabeledControlSection variant="editor">
            <div className="flex gap-2">
              <Button tone="primary" iconLeft="shuffle" className="min-w-0 flex-1" onClick={onRandomise} data-randomise>Randomise</Button>
              <Button tone="primary" iconLeft="rotate-left" className="min-w-0 flex-1" onClick={onReset} data-reset>Reset</Button>
            </div>
            <LabeledControl horizontal label={target ? `Lock ${target}` : 'Lock a letter'}>
              <span className="flex flex-1 justify-end"><ToggleSwitch variant="bare" aria-label="Lock the picked letter" checked={lockOn} disabled={!target} onChange={onLock} /></span>
            </LabeledControl>
          </LabeledControlSection>
        </>}
        {tab === 'spacing' && <>
          <LabeledControlSection variant="editor" label="Spacing">{spacingRows}</LabeledControlSection>
          <LabeledControlSection variant="editor" label="Nibs"
            end={<Button iconOnly="plus" aria-label="Add a nib" onClick={onAddNib} className="size-4! rounded-xs" data-add-nib />}>{nibRows}</LabeledControlSection>
        </>}
        {tab === 'project' && (
          <LabeledControlSection variant="editor" label="Project">
            <LabeledControl horizontal label="Name">
              <Input size="sm" className="min-w-0 flex-1" aria-label="Name" value={name} data-setting="name" onChange={(e) => onName?.(e.target.value)} />
            </LabeledControl>
            <LabeledControl horizontal label="Default string">
              <Input size="sm" className="min-w-0 flex-1" aria-label="Default string" value={defaultString} data-setting="defaultString"
                onChange={(e) => onDefaultString?.(e.target.value)} />
            </LabeledControl>
            <LabeledControl horizontal label="Card shows">
              <Input size="sm" className="min-w-0 flex-1" aria-label="Card shows" maxLength={12} placeholder={cardPlaceholder} value={card} data-setting="card"
                onChange={(e) => onCard?.(e.target.value)} />
            </LabeledControl>
          </LabeledControlSection>
        )}
      </div>
    </ModalDialog>
  )
}
