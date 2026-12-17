import { MenuBar } from '@kolkrabbi/kol-shell'
import { Button } from '@kolkrabbi/kol-component'

const noop = () => {}
const go = (label) => ({ label, onClick: noop })
const MENUS = [
  { label: 'File', items: [
    { label: 'New', kbd: '⌘N', onClick: noop }, { label: 'Files…', kbd: '⌘O', onClick: noop },
    { label: 'Starters', items: ['Blank', 'Poster'].map(go) }, { divider: true },
    { label: 'Save…', kbd: '⌘S', onClick: noop }, { label: 'Save as…', kbd: '⌘⇧S', onClick: noop }, { divider: true },
    { label: 'Export', items: ['Export SVG', 'Export PNG', 'Batch export…', 'Open output window'].map(go) },
  ] },
  { label: 'Edit', items: [{ label: 'Undo', kbd: '⌘Z', onClick: noop }, { label: 'Redo', kbd: '⌘⇧Z', onClick: noop }] },
  { label: 'View', items: [{ label: 'Show / hide rulers', checked: true, onClick: noop }, go('Preview mode')] },
]

export const variants = ['bar', 'rail']

const FOLIO_MENUS = [
  { label: 'File', items: [{ label: 'New', kbd: '⌘N', checked: false, onClick: noop }, { label: 'Save', kbd: '⌘S', checked: false, onClick: noop }, { divider: true }, { label: 'Export', kbd: '', checked: false, onClick: noop }] },
  { label: 'View', items: [{ label: 'Word wrap', kbd: '', checked: true, onClick: noop }, { label: 'Preview', kbd: '', checked: false, disabled: true }] },
]

export default function MenuBarPreview({ variant = 'bar' }) {
  if (variant === 'rail') return (
    <div className="h-[300px] w-full">
      <MenuBar variant="rail" menus={FOLIO_MENUS}><Button variant="ghost" iconLeft="search">Find</Button></MenuBar>
    </div>
  )
  return (
    <div className="w-full overflow-hidden rounded">
      <MenuBar app="FXR" menus={MENUS} end={[{ label: 'Help', items: [{ label: 'Show / hide shortcuts', kbd: '?', onClick: noop }] }]} />
    </div>
  )
}
