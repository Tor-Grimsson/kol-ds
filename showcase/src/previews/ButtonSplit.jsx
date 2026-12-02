import { ButtonSplit } from '@kolkrabbi/kol-component'

export const stage = 'md'

/* `default` the menu its own; `onMenu` the host opens its menu (kolbox's SplitButton); `iconOnly` the tool dock's slot */
export const variants = ['default', 'onMenu', 'iconOnly']

const noop = () => {}
const items = [{ label: 'Export PNG', onPress: noop }, { label: 'Export loop (webm)', onPress: noop }, { label: 'Record', onPress: noop }, { label: 'Batch export', onPress: noop }]

/* the main action, the divider and the ⌄ menu — primary and the grey well */
export default function ButtonSplitPreview({ variant = 'default' }) {
  if (variant === 'iconOnly') return <ButtonSplit iconOnly="pen-nib" aria-label="Pen" tooltip="Pen" onClick={noop} items={items} />
  const host = variant === 'onMenu' ? { onMenu: noop } : {}
  return (
    <div className="flex gap-3">
      <ButtonSplit tone="primary" icon="download" onClick={noop} items={items} {...host}>Export PNG</ButtonSplit>
      <ButtonSplit tone={variant === 'onMenu' ? 'secondary' : 'grey'} icon="download" onClick={noop} items={items} {...host}>Export PNG</ButtonSplit>
    </div>
  )
}
