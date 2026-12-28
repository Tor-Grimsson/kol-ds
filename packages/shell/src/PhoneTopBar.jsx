import { forwardRef, useRef, useState } from 'react'
import { Menu } from '@kolkrabbi/kol-component'
import Icon from '@kolkrabbi/kol-component/utilities/kolboxGlyph'

export const PHONE_GROUND = 'bg-[color-mix(in_srgb,var(--kol-surface-primary)_90%,transparent)]'
export const PHONE_FILLED = 'flex h-(--kol-ctl) shrink-0 items-center gap-1 rounded-full bg-accent-primary px-3 text-(length:--kol-ui-text) leading-(--kol-ui-text-lh) font-medium text-accent-on-primary outline-none select-none active:opacity-80'

/**
 * PhoneButton: The phone's round icon button. 44 and fully round: the top bar's and a PhoneRail head's.
 *
 * @param {string}   icon              the icon's name; a chevron takes the table's chevron size
 * @param {string}   label             its accessible name
 * @param {Function} [onClick]
 * @param {boolean}  [pressed=false]   lit, in the accent
 * @param {boolean}  [ground=false]    on a ground of its own, over the picture
 * @param {boolean}  [disabled=false]
 */
export const PhoneButton = forwardRef(function PhoneButton({ icon, label, onClick, pressed = false, ground = false, disabled = false, className = '', ...rest }, ref) {
  return (
    <button ref={ref} type="button" aria-label={label} aria-pressed={pressed || undefined} disabled={disabled} onClick={onClick} {...rest}
      className={`flex size-(--kol-ctl) shrink-0 items-center justify-center rounded-full outline-none disabled:opacity-40 ${pressed ? 'bg-(--kol-fg-16) text-accent-primary' : `text-surface-on-primary ${ground ? `${PHONE_GROUND} active:opacity-80` : 'active:bg-(--kol-fg-08)'}`} ${className}`.trim()}>
      <Icon name={icon} size={20} />
    </button>
  )
})

/**
 * PhoneTopBar: The top of a phone's editing screen. What is open, a step either way, a filled button and More. It has
 * no band: the bar takes no touch, only its controls do, so the picture shows and answers between them. Pass its ref to
 * PhoneRail's `top`, where the rail's full rest ends.
 *
 * @param {string}   [title]                 the name; unset, `nameLabel`
 * @param {string}   [sub]                   a second, quieter line
 * @param {Function} [onName]                a tap on the name
 * @param {string}   [nameLabel]             the name button's accessible name
 * @param {Function} [onStep]                `(-1 | 1) => void`; set, the two arrows are drawn
 * @param {string}   [prevLabel='Previous']  the left arrow's name
 * @param {string}   [nextLabel='Next']      the right arrow's name
 * @param {Object}   [primary]               `{ label, onPress }`, the filled button
 * @param {Array}    [more=[]]               the More menu's rows in groups, `[[{ label, run }]]`
 */
const PhoneTopBar = forwardRef(function PhoneTopBar({ title, sub, onName, nameLabel, onStep, prevLabel = 'Previous', nextLabel = 'Next', primary, more = [] }, ref) {
  const at = useRef(null)
  const [open, setOpen] = useState(false)
  return (
    <header ref={ref} data-density="phone" data-phone-top className="pointer-events-none fixed inset-x-0 top-0 z-30 flex h-[calc(var(--kol-safe-top)+var(--kol-phone-top))] items-end px-(--kol-phone-margin) pt-(--kol-safe-top) pb-1 text-surface-on-primary">
      <div className="flex h-(--kol-ctl) w-full items-center gap-1">
        <span className="flex min-w-0 flex-1">
          <button type="button" onClick={onName} aria-label={nameLabel} className={`pointer-events-auto flex h-(--kol-ctl) max-w-full min-w-0 items-center gap-1 rounded-full ${PHONE_GROUND} px-3 text-left outline-none active:opacity-80`}>
            <span className="flex min-w-0 flex-col">
              <span className="flex min-w-0 items-center gap-1"><span className="truncate text-(length:--kol-ui-text) leading-5 [font-weight:var(--kol-phone-weight-strong)]">{title || nameLabel}</span><Icon name="chevron-down" size={12} className="shrink-0 text-oq-64" /></span>
              {sub && <span className="truncate text-(length:--kol-phone-text-2) leading-4 [font-weight:var(--kol-phone-weight)] text-oq-64">{sub}</span>}
            </span>
          </button>
        </span>
        {onStep && <PhoneButton icon="chevron-left" ground label={prevLabel} className="pointer-events-auto" onClick={() => onStep(-1)} />}
        {onStep && <PhoneButton icon="chevron-right" ground label={nextLabel} className="pointer-events-auto" onClick={() => onStep(1)} />}
        {primary && <button type="button" className={`pointer-events-auto ${PHONE_FILLED}`} onClick={primary.onPress}>{primary.label}</button>}
        <PhoneButton ref={at} icon="more" label="More" ground className="pointer-events-auto" onClick={() => setOpen(true)} />
      </div>
      <Menu aria-label="More" anchor={at} open={open} onClose={() => setOpen(false)} onSelect={(row) => row.run?.()} size="lg" groups={more} />
    </header>
  )
})

export default PhoneTopBar
