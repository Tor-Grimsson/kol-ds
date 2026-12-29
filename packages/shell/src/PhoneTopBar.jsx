import { forwardRef, useRef, useState } from 'react'
import { Button, ButtonGroup, Menu } from '@kolkrabbi/kol-component'
import Icon from '@kolkrabbi/kol-component/utilities/kolboxGlyph'

const CHEVRON = 'kol-chevron kol-rail-chevron'

/** PhoneFilled: the one blue button of a mobile bar or a rail's head. */
export const PhoneFilled = ({ icon, children, className = '', ...rest }) => <Button variant="accent" iconLeft={icon} data-phone-filled className={`shrink-0 ${className}`.trim()} {...rest}>{children}</Button>

/**
 * PhoneButton: The icon button of a mobile bar. KOL's Button as an icon, 32 round with a press area of 44: the top bar's and a PhoneRail head's.
 *
 * @param {string}   icon              the icon's name
 * @param {string}   label             its accessible name
 * @param {Function} [onClick]
 * @param {boolean}  [pressed=false]   lit, in the accent
 * @param {boolean}  [ground=false]    on the see-through fill, over the picture
 * @param {boolean}  [disabled=false]
 */
export const PhoneButton = forwardRef(function PhoneButton({ icon, label, onClick, pressed = false, ground = false, disabled = false, className = '', ...rest }, ref) {
  return (
    <span ref={ref} className={`inline-flex shrink-0 ${className}`.trim()}>
      <Button variant={ground || pressed ? 'primary' : 'ghost'} iconOnly={icon} aria-label={label} aria-pressed={pressed || undefined} disabled={disabled} onClick={onClick} data-phone-button {...rest}
        className={`${ground ? 'kol-mobile-glass' : ''} ${pressed ? 'text-accent-primary!' : ''}`.trim()} />
    </span>
  )
})

/**
 * PhoneTopBar: The top row of a mobile working screen. The way back, what is open, a step either way, a button and More. It has
 * no band: the row takes no touch, only its controls do, so the picture shows and answers between them. Each stands on a round fill
 * of the field's colour, see-through with a blur; the name takes it once the picture is moved (`data-moved` round the row). `MobileWork` draws it. Pass its ref to
 * PhoneRail's `top`, where the rail's full rest ends.
 *
 * @param {string}   [title]                 the name; unset, `nameLabel`
 * @param {string}   [sub]                   a second, quieter line
 * @param {Function} [onBack]                the way back, an arrow before the name
 * @param {string}   [backLabel='Back']      the arrow's name
 * @param {Function} [onName]                a tap on the name
 * @param {string}   [nameLabel]             the name button's accessible name
 * @param {Function} [onStep]                `(-1 | 1) => void`; set, the two arrows are drawn, joined
 * @param {string}   [prevLabel='Previous']  the left arrow's name
 * @param {string}   [nextLabel='Next']      the right arrow's name
 * @param {Object}   [primary]               `{ label, icon?, onPress }`: with an `icon` a round icon button named by its label, without one the filled button
 * @param {Array}    [more=[]]               the More menu's rows in groups, `[[{ label, run }]]`; none, no More
 */
const PhoneTopBar = forwardRef(function PhoneTopBar({ title, sub, onBack, backLabel = 'Back', onName, nameLabel, onStep, prevLabel = 'Previous', nextLabel = 'Next', primary, more = [] }, ref) {
  const at = useRef(null)
  const [open, setOpen] = useState(false)
  const Name = onName ? 'button' : 'span'
  return (
    <header ref={ref} data-density="phone" data-phone-top className="pointer-events-none fixed inset-x-0 top-0 z-30 flex h-[calc(var(--kol-safe-top)+var(--kol-phone-top))] items-center gap-2 px-(--kol-phone-margin) pt-(--kol-safe-top) font-[family-name:var(--kol-font-family-sans)] text-surface-on-primary">
      {onBack && <PhoneButton icon="arrow-left" ground label={backLabel} className="pointer-events-auto" onClick={onBack} />}
      <span className={`flex min-w-0 flex-1 ${onBack ? '-ml-1' : '-ml-3'}`}>
        <Name {...(onName ? { type: 'button', onClick: onName, 'aria-label': nameLabel } : {})} data-phone-name
          className={`kol-mobile-glass kol-mobile-glass--name pointer-events-auto flex min-w-0 flex-col justify-center rounded-full text-left outline-none ${onBack ? 'pr-4 pl-2' : 'px-3'} ${sub ? 'h-10' : 'h-8'}`}>
          <span className="flex min-w-0 items-center gap-1"><span className="truncate text-(length:--kol-ui-text) leading-5 [font-weight:var(--kol-phone-weight-strong)]">{title || nameLabel}</span>{onName && <Icon name="chevron-down" size={12} className={`${CHEVRON} shrink-0`} />}</span>
          {sub && <span className="truncate text-(length:--kol-phone-text-2) leading-4 [font-weight:var(--kol-phone-weight)] text-oq-64">{sub}</span>}
        </Name>
      </span>
      {onStep && <ButtonGroup variant="icons" className="kol-mobile-glass pointer-events-auto" options={[
        { icon: 'chevron-left', ariaLabel: prevLabel, onPress: () => onStep(-1) },
        { icon: 'chevron-right', ariaLabel: nextLabel, onPress: () => onStep(1) },
      ]} />}
      {primary && (primary.icon
        ? <PhoneButton icon={primary.icon} ground label={primary.label} disabled={primary.disabled} className="pointer-events-auto" onClick={primary.onPress} />
        : <PhoneFilled className="pointer-events-auto" onClick={primary.onPress}>{primary.label}</PhoneFilled>)}
      {more.length > 0 && <PhoneButton ref={at} icon="more" label="More" aria-haspopup="menu" aria-expanded={open} ground className="pointer-events-auto" onClick={() => setOpen((o) => !o)} />}
      <Menu aria-label="More" anchor={at} open={open} onClose={() => setOpen(false)} onSelect={(row) => row.run?.()} size="lg" groups={more} />
    </header>
  )
})

export default PhoneTopBar
