import { useRef, useState } from 'react'
import { ButtonSplit, Menu } from '@kolkrabbi/kol-component'

export const title = 'Split button with your own menu'
export const text = 'Pass `onMenu` and open a Menu of your own from the arrow, as Copy Page does at the top of this page.'

export default function ButtonGroupSplitMenu() {
  const anchor = useRef(null)
  const [open, setOpen] = useState(false)
  return (
    <span ref={anchor} className="inline-flex">
      <ButtonSplit size="md" tone="primary" icon="copy" onClick={() => {}} onMenu={() => setOpen((o) => !o)} menuOpen={open} menuLabel="More to copy" menuTooltip={false}>Copy page</ButtonSplit>
      <Menu aria-label="More to copy" anchor={anchor} placement="bottom-start" open={open} onOpenChange={setOpen} onSelect={() => setOpen(false)}
        groups={[[{ label: 'Copy link' }, { label: 'Copy as Markdown' }]]} />
    </span>
  )
}
