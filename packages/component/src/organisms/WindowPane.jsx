import { PopoverPanel } from '../utilities/Popover.jsx'

/* WindowPane — a rail tab opened as its own window, lifted from kol-fxr (editor/shell/windows/WindowPane.jsx,
   plan-2026-12-08-ds-owns-the-ui 3.2): a popover at the left rail's right edge, its top level with the rail's, 320 wide
   (`--kol-popover-w-lg`). name: the window's id, read by scripts as data-window. */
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
