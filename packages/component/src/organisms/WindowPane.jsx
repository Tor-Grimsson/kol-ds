import { PopoverPanel } from '../utilities/Popover.jsx'

export default function WindowPane({ title, name, onClose, children }) {
  return (
    <PopoverPanel
      anchor={document.querySelector('[data-rail="left"]') ?? document.querySelector('[data-canvas]')}
      open
      onClose={onClose}
      placement="right-start"
      title={title}
      width="var(--kol-popover-w-lg)"
    >
      <div className="flex flex-col gap-3 px-4 pb-4" data-window={name}>{children}</div>
    </PopoverPanel>
  )
}
