import AccountMenu from '../molecules/AccountMenu.jsx'
import Button from '../atoms/Button.jsx'
import { MenuTrigger } from '../molecules/Menu.jsx'
import { Tooltip } from '../utilities/Popover.jsx'

/* taxonomy-ok: organism — a full-window layer: the stage, its top bar, the frame counter and Restart */
/**
 * PresentFrame — an editor's played frame presented on black, from kol-fxr's `editor/play/Present.jsx` (kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 3.17; Figma's Present). Not `PresentChrome`, which pages a deck's slides. The frame is
 * centred on a #000 stage the size of the viewport at `size` ({ width, height }, the host fits it); `children` is what
 * plays. A bar along the top: `name` as a menu at the centre; the account chip, Settings and Fullscreen at the right.
 * The frame's number over the count (`n`, `count`) at the bottom centre, Restart and its key R at the bottom right.
 *
 * It holds no player and no keys: the host hands in `account` ({ initial, src, onClick }), `onSettings`, `onFullscreen`,
 * `onRestart`, and its `ref` (the root it focuses and asks to go full screen).
 */
export default function PresentFrame({ ref, name, size, children, account = {}, onSettings, onFullscreen, n = 1, count = 1, onRestart }) {
  return (
    <div ref={ref} tabIndex={-1} data-theme="dark" data-play-present className="fixed inset-0 z-50 overflow-hidden outline-none" style={{ background: '#000' }}>
      <div className="absolute inset-0 flex items-center justify-center" data-present-stage>
        <div style={size} data-present-frame>{children}</div>
      </div>
      {/* the bar, 48 with its line; the name centred on the window */}
      <div className="absolute inset-x-0 top-0 flex h-12 items-center border-b border-(--kol-ui-line) bg-surface-secondary pr-2" data-present-bar>
        <span className="absolute left-1/2 -translate-x-1/2">
          <MenuTrigger chevron aria-haspopup="menu" className="text-[14px]" data-present-title>{name || 'Untitled'}</MenuTrigger>
        </span>
        <span className="ml-auto flex items-center gap-4">
          <Tooltip variant="kolbox" asChild label="Account"><span className="flex"><AccountMenu compact initial={account.initial} src={account.src} name="Account" onClick={account.onClick} /></span></Tooltip>
          <Tooltip variant="kolbox" label="Settings"><Button variant="kolbox" iconOnly="settings-sliders-vertical" iconSize={16} aria-label="Settings" onClick={onSettings} className="size-8!" /></Tooltip>
          <Tooltip variant="kolbox" label="Fullscreen"><Button variant="kolbox" iconOnly="expand" iconSize={16} aria-label="Fullscreen" onClick={onFullscreen} className="size-8!" data-present-fullscreen /></Tooltip>
        </span>
      </div>
      <div className="absolute bottom-2 left-1/2 flex h-10 w-[52px] -translate-x-1/2 items-center justify-center rounded-md bg-surface-secondary text-[12px] text-surface-on-primary tabular-nums" data-present-counter>{n} / {count}</div>
      <Button variant="kolbox" iconLeft="rotate-left" iconSize={14} onClick={onRestart} data-present-restart
        className="absolute! right-3 bottom-2 h-[30px]! gap-1.5! rounded-[var(--kol-radius-10)]! bg-surface-secondary! px-3! text-[12px]! text-surface-on-primary!">
        Restart<span className="ml-0.5 text-oq-64">R</span>
      </Button>
    </div>
  )
}
