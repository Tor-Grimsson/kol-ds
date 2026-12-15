import { useRef, useState } from 'react'
import { ButtonSplit, Menu } from '@kolkrabbi/kol-component'

export const stage = 'hug'

export const variants = ['default', 'onMenu', 'iconOnly']

const noop = () => {}
const items = [{ label: 'Export PNG', onPress: noop }, { label: 'Export loop (webm)', onPress: noop }, { label: 'Record', onPress: noop }, { label: 'Batch export', onPress: noop }]

export default function ButtonSplitPreview({ variant = 'default' }) {
  if (variant === 'iconOnly') return <ButtonSplit iconOnly="pen-nib" variant="tool" aria-label="Pen" tooltip="Pen" onClick={noop} items={items} />
  const host = variant === 'onMenu' ? { onMenu: noop } : {}
  return <ButtonSplit tone="accent" icon="download" onClick={noop} items={items} {...host}>Export PNG</ButtonSplit>
}

function FileTitle() {
  const at = useRef(null)
  const [open, setOpen] = useState(false)
  return (
    <span ref={at} className="inline-flex">
      <ButtonSplit tone="ghost" onMenu={() => setOpen((o) => !o)} onRename={noop} menuLabel="File menu" aria-expanded={open}>untitled</ButtonSplit>
      {open && <Menu open anchor={at} aria-label="File" onClose={() => setOpen(false)} items={[{ label: 'New document', onClick: noop }, { label: 'Save', kbd: '⌘S', onClick: noop }, { divider: true }, { label: 'Export', items: [{ label: 'PNG', onClick: noop }, { label: 'SVG', onClick: noop }] }]} />}
    </span>
  )
}

export function examples({ variant = 'default' }) {
  const host = variant === 'onMenu' ? { onMenu: noop } : {}
  if (variant === 'iconOnly') return (
    <div className="flex items-center gap-4">
      <ButtonSplit iconOnly="play" variant="action" aria-label="Present" tooltip="Present" onClick={noop} items={items} />
      <ButtonSplit iconOnly="play" variant="action" iconSize={18} filled aria-label="Present filled" tooltip="Present" onClick={noop} items={items} />
      <ButtonSplit iconOnly="play" variant="action" size="sm" aria-label="Present small" tooltip="Present" onClick={noop} items={items} />
      <ButtonSplit iconOnly="play" variant="action" aria-label="Preview" tooltip="Preview" onClick={noop} onSelect={noop}
        groups={[[{ label: 'Preview in place', check: true }, { label: 'Preview in a window' }], [{ label: 'Show grid', check: true }]]} />
    </div>
  )
  return (
    <div className="flex gap-3">
      {variant === 'onMenu' && <FileTitle />}
      <ButtonSplit tone={variant === 'onMenu' ? 'secondary' : 'primary'} icon="download" onClick={noop} items={items} {...host}>Export PNG</ButtonSplit>
    </div>
  )
}
