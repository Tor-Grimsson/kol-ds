import { useState } from 'react'
import { Button, Dropdown, Input, LabeledControl, LabeledControlSection, SettingsFooter, SettingsMulti, SettingsPanel, Switch, Tooltip } from '@kolkrabbi/kol-component'

export const variants = ['drawer', 'overlay', 'rail', 'section']

const DEFAULTS = { kinds: ['image', 'video', 'markdown'], columns: false, flat: false, groupVariants: true, pageSize: 200, video: 'poster', layout: 'grid', sortBy: 'date', sortDir: 'desc' }
const KINDS = ['audio', 'video', 'image', 'markdown', 'json', 'yaml', 'text', 'code', 'playlist', 'font', 'archive', 'other'].map((k) => ({ value: k, label: k }))

export default function SettingsPanelPreview({ variant = 'drawer' }) {
  if (variant === 'rail') return (
    <div className="flex w-60 flex-col">
      <LabeledControlSection variant="rail" label="Position" end={<Button iconOnly="plus" aria-label="Add" className="size-4!" />}>
        <LabeledControl horizontal label="X"><Input size="xs" defaultValue="140" /></LabeledControl>
        <LabeledControl horizontal label="Y"><Input size="xs" defaultValue="280" /></LabeledControl>
      </LabeledControlSection>
      <LabeledControlSection variant="rail" label="Effects" />
    </div>
  )
  if (variant === 'section') return (
    <div className="flex w-60 flex-col gap-6" data-control-section-specimen>
      <LabeledControlSection label="Motion">
        <LabeledControl horizontal label="Speed"><Input size="xs" defaultValue="1.0" /></LabeledControl>
      </LabeledControlSection>
      <LabeledControlSection>
        <LabeledControl horizontal label="Opacity"><Input size="xs" defaultValue="100" /></LabeledControl>
      </LabeledControlSection>
      <LabeledControlSection variant="inspector" label="ASPECT">
        <LabeledControl horizontal label="Ratio"><Input size="xs" defaultValue="16:9" /></LabeledControl>
      </LabeledControlSection>
    </div>
  )
  const [open, setOpen] = useState(false)
  const [s, setS] = useState(DEFAULTS)
  const set = (patch) => setS((prev) => ({ ...prev, ...patch }))
  const toggleKind = (k) => set({ kinds: s.kinds.includes(k) ? s.kinds.filter((x) => x !== k) : [...s.kinds, k] })
  return (
    <>
      <Button size="xs" onClick={() => setOpen(true)}>Display settings</Button>
      <SettingsPanel open={open} variant={variant} title="Display settings" onClose={() => setOpen(false)} footer={<SettingsFooter onReset={() => setS(DEFAULTS)} />}>
        <LabeledControlSection label="Structure" divided rowGap={1}>
          <LabeledControl label="Columns" hint="Finder-style columns instead of folder rows" align="end"><Switch size="sm" aria-label="Columns" checked={s.columns} onChange={(v) => set({ columns: v })} /></LabeledControl>
          <LabeledControl label="Flat" hint="ignore folders, show the whole subtree" align="end"><Switch size="sm" aria-label="Flat" checked={s.flat} onChange={(v) => set({ flat: v })} /></LabeledControl>
          <LabeledControl label="Group resolutions" hint="197 sets — previews the smallest file" align="end"><Switch size="sm" aria-label="Group resolutions" checked={s.groupVariants} onChange={(v) => set({ groupVariants: v })} /></LabeledControl>
          <LabeledControl label="Fold HLS segments" hint="no segments in this bucket" align="end"><Tooltip label="nothing to fold here"><Switch size="sm" aria-label="Fold HLS segments" checked={false} disabled /></Tooltip></LabeledControl>
        </LabeledControlSection>
        <LabeledControlSection label="Loading" divided>
          <LabeledControl label="Kinds" align="fill"><SettingsMulti options={KINDS} selected={s.kinds} onToggle={toggleKind} /></LabeledControl>
          <LabeledControl label="Page size" hint="entries mounted at once" align="fill"><Dropdown options={[100, 200, 500, { value: 0, label: 'All' }]} value={s.pageSize} onChange={(v) => set({ pageSize: v })} ariaLabel="Page size" className="w-full" /></LabeledControl>
          <LabeledControl label="Video preview" hint="poster uses the sibling image; autoload fetches the file" align="fill"><Dropdown options={[{ value: 'poster', label: 'Poster' }, { value: 'none', label: 'None' }, { value: 'autoload', label: 'Autoload' }]} value={s.video} onChange={(v) => set({ video: v })} ariaLabel="Video preview" className="w-full" /></LabeledControl>
        </LabeledControlSection>
        <LabeledControlSection label="Layout" divided>
          <LabeledControl label="View" align="fill"><Dropdown options={[{ value: 'off', label: 'Off' }, { value: 'grid', label: 'Grid' }, { value: 'list', label: 'List' }]} value={s.layout} onChange={(v) => set({ layout: v })} ariaLabel="View" className="w-full" /></LabeledControl>
          <LabeledControl label="Sort" align="fill"><Dropdown options={[{ value: 'name', label: 'Name' }, { value: 'date', label: 'Date' }, { value: 'size', label: 'Size' }, { value: 'kind', label: 'Kind' }]} value={s.sortBy} onChange={(v) => set({ sortBy: v })} ariaLabel="Sort" className="w-full" /></LabeledControl>
          <LabeledControl label="Direction" align="fill"><Dropdown options={[{ value: 'asc', label: '↓ Asc' }, { value: 'desc', label: '↑ Desc' }]} value={s.sortDir} onChange={(v) => set({ sortDir: v })} ariaLabel="Direction" className="w-full" /></LabeledControl>
        </LabeledControlSection>
      </SettingsPanel>
    </>
  )
}
