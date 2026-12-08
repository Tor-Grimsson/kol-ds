import { ButtonSplit } from '@kolkrabbi/kol-component'

export const stage = 'md'

/* `default` the menu its own; `onMenu` the host opens its menu (kolbox's SplitButton); `iconOnly` the tool dock's slot */
export const variants = ['default', 'onMenu', 'iconOnly']

const noop = () => {}
const items = [{ label: 'Export PNG', onPress: noop }, { label: 'Export loop (webm)', onPress: noop }, { label: 'Record', onPress: noop }, { label: 'Batch export', onPress: noop }]

/* the main action, the divider and the ⌄ menu — primary and the grey well */
export default function ButtonSplitPreview({ variant = 'default' }) {
  /* `filled` (2026-12-03): the fill at rest on both halves, over a picture; `iconSize` the main glyph's box */
  if (variant === 'iconOnly') return (
    <div className="flex items-center gap-4">
      {/* `tool` (Figma's dock): the hovered half fills alone; `action` (Figma's Present): a hover fills both halves */}
      <ButtonSplit iconOnly="pen-nib" variant="tool" aria-label="Pen" tooltip="Pen" onClick={noop} items={items} />
      <ButtonSplit iconOnly="play" variant="action" aria-label="Present" tooltip="Present" onClick={noop} items={items} />
      <ButtonSplit iconOnly="play" variant="action" iconSize={18} filled aria-label="Present filled" tooltip="Present" onClick={noop} items={items} />
      {/* `size="sm"`: the 24 step, the 16 glyph and a 16 by 24 ⌄ (Figma's selection head) */}
      <ButtonSplit iconOnly="play" variant="action" size="sm" aria-label="Present small" tooltip="Present" onClick={noop} items={items} />
      {/* `groups`: the ⌄ opens the one Menu, rules between groups and checked rows (fxr's Preview menu) */}
      <ButtonSplit iconOnly="play" variant="action" aria-label="Preview" tooltip="Preview" onClick={noop} onSelect={noop}
        groups={[[{ label: 'Preview in place', check: true }, { label: 'Preview in a window' }], [{ label: 'Show grid', check: true }]]} />
    </div>
  )
  const host = variant === 'onMenu' ? { onMenu: noop } : {}
  return (
    <div className="flex gap-3">
      {/* `onRename`: the main half's press turns the split into a rename field */}
      {variant === 'onMenu' && <ButtonSplit tone="ghost" onMenu={noop} onRename={noop} menuLabel="File menu">untitled</ButtonSplit>}
      <ButtonSplit tone="primary" icon="download" onClick={noop} items={items} {...host}>Export PNG</ButtonSplit>
      <ButtonSplit tone={variant === 'onMenu' ? 'secondary' : 'grey'} icon="download" onClick={noop} items={items} {...host}>Export PNG</ButtonSplit>
    </div>
  )
}
