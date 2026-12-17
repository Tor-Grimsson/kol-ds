import Button from '../atoms/Button.jsx'

/**
 * MobileAnnouncementCard — A phone's what's-new card. kol-fxr's MobileAnnouncementCard (lifted 2026-12-09): 344 wide on
 * the panel, radius 16, 16 in: the square picture box (oq-08, or `picture`), the title (17 / 21 medium) and its line
 * (15 / 29, muted) 20 under it and 10 over the button (the accent Button at lg, 44 high, radius 16). With no
 * `line` and no `action` it is the picture and the title alone. `compact`: the app carousel's card, 200 wide on the
 * ground. The picture box is a square, the card's width less the 16 a side, so a `style` width makes the card any size.
 *
 * @param {string}    [picture]
 * @param {ReactNode} title
 * @param {ReactNode} [line]
 * @param {ReactNode} [action]
 * @param {Function} [onAction]  the button's words and its press
 * @param {boolean}   [compact=false]
 */
export default function MobileAnnouncementCard({ picture, title, line, action, onAction, compact = false, className = '', ...rest }) {
  return (
    <div className={`flex flex-col items-start overflow-hidden rounded-[var(--kol-radius-16)] p-4 font-[family-name:var(--kol-font-family-sans)] ${compact ? 'w-[200px] bg-surface-primary' : 'w-[344px] bg-surface-secondary'} ${className}`} data-mobile-announcement-card {...rest}>
      <div className="relative aspect-square w-full shrink-0 overflow-hidden bg-(--kol-oq-08)">
        {picture && <img alt="" src={picture} draggable={false} className="pointer-events-none absolute inset-0 size-full object-cover" />}
      </div>
      <div className={`flex w-full flex-col gap-2 pt-5 ${line || action ? 'pb-[10px]' : ''}`}>
        <p className="m-0 text-[17px] leading-[21px] font-medium whitespace-nowrap text-surface-on-primary">{title}</p>
        {line && <p className="m-0 text-[15px] leading-[29px] text-oq-64">{line}</p>}
      </div>
      {action && <Button variant="accent" size="md" className="h-11 w-full rounded-[var(--kol-radius-16)]" onClick={onAction}>{action}</Button>}
    </div>
  )
}
