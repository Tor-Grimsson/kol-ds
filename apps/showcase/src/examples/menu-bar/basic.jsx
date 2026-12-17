import { useState } from 'react'
import { MenuBar } from '@kolkrabbi/kol-shell'

export const height = 384

export default function MenuBarBasic() {
  const [rulers, setRulers] = useState(true)
  const menus = [
    { label: 'File', items: [
      { label: 'New', kbd: '⌘N' },
      { label: 'Open', kbd: '⌘O' },
      { label: 'Export', items: [{ label: 'PNG' }, { label: 'SVG' }, { label: 'PDF' }] },
      { divider: true },
      { label: 'Print', kbd: '⌘P' },
    ] },
    { label: 'Edit', items: [{ label: 'Undo', kbd: '⌘Z' }, { label: 'Redo', kbd: '⇧⌘Z' }, { divider: true }, { label: 'Paste', disabled: true }] },
    { label: 'View', items: [{ label: 'Rulers', checked: rulers, onClick: () => setRulers(!rulers) }, { label: 'Zoom to fit', kbd: '⌘0' }] },
  ]
  return (
    <div className="flex h-80 w-full items-start justify-center self-stretch">
      <MenuBar app="Studio" menus={menus} end={[{ label: 'Help', items: [{ label: 'Keys', kbd: '⌘/' }] }]} className="w-full max-w-lg" />
    </div>
  )
}
