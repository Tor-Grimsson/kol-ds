import Avatar from '../atoms/Avatar.jsx'
import { Menu, MenuTrigger } from './Menu.jsx'
import IconGlyph from '../utilities/IconGlyph.jsx'

/**
 * AccountMenu — The account's circle and its menu. `(A) ⌄ Profile · Settings · Sign out` (float-everything W4 row 60,
 * 2026-11-04 — the exploration's 36 avatar button; KOL had Avatar and Menu, never composed). The trigger is a float
 * icon-only circle (36, the md float height): the `Avatar` when there is an `initial` or a `src`, the `user` glyph
 * when there is neither; lit while the menu is open. The menu is `Menu`'s rows as data (`items`), right-aligned
 * under the circle, in the float look — a `Sign out` row takes `tone: 'danger'`.
 *
 * @param {string}   [initial]   the avatar's letter
 * @param {string}   [src]       the avatar's photo
 * @param {string}   [name]      names the trigger for a screen reader (default `Account`)
 * @param {Array}    items       `Menu`'s rows
 * @param {'start'|'end'} [align]  default `end`
 * @param {'sm'|'md'|'lg'} [size]  the circle (default md)
 * @param {string}   [className]
 * @param {boolean} [compact]  the chip (kolbox's AccountChip, W31.2 batch 4, 2026-11-18; a plain prop since
 *   plan-2026-11-29-one-set-fold W3 run 2), the trigger only: the xs Avatar (20) on the chip's fill then the 12 chevron in
 *   oq-64, 4 apart, the accent's focus line. No menu (its host has none to open); `items` and `align` are not read. Other
 *   props land on the button. Chrome in kol-theme `.kol-account-chip`, the fill `--kol-account-chip-fill` (kolbox the field).
 *   kolbox draws Figma's chip, 47 by 24 (AvatarRingInsideAndAccountChip, kol-fxr 2026-12-04; was 51 by 24): the picture at
 *   24 on top, in a 2 cut of the ground, its 1px ring inside; the chevron on its own flat 24 disc in the field, 5 under the
 *   picture's edge (`--kol-account-chip-avatar`, `-avatar-cut`, `-cut-color`, `-avatar-ring`, `-caret-*`, `-pr`)
 * @param {boolean} [showName=false]  draws `name` inside the one trigger (kol-fxr's Home rail foot, 2026-12-03), the UI
 *   text in the ink, truncating; compact: after the chip (picture, caret, then the name 8 after), full form: 8 after the circle; the trigger then fills its row. Both forms; the full form's
 *   trigger is `MenuTrigger` with the circle as its `leading`
 * @param {'kolbox'|'folio'} [variant]  accepted (on the retirement ledger): `kolbox` draws `compact`
 */
/* the old theme word: `kolbox` draws the chip (W3 run 2, on the retirement ledger) */
const THEME_WORDS = ['kolbox']

export default function AccountMenu({ initial, src, name = 'Account', items = [], align = 'end', size = 'md', className = '', variant, compact, accent, showName = false, ...rest }) {
  if (accent === 'secondary') rest['data-accent'] = accent
  if (compact ?? THEME_WORDS.includes(variant)) {
    return (
      <button type="button" aria-label={name} aria-haspopup="menu" data-account-chip
        className={`kol-account-chip inline-flex ${showName ? 'min-w-0 flex-1' : 'shrink-0'} items-center gap-1 rounded-full outline-none focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-offset-1 ${className}`.trim()} {...rest}>
        <Avatar initial={initial} src={src} size="xs" />
        {/* the caret's own box: a theme may draw it as a disc over the picture's edge (kolbox, 2026-12-03) */}
        <span className="kol-account-chip-caret inline-flex shrink-0 items-center justify-center rounded-full">
          <IconGlyph name="chevron-down" size={12} />
        </span>
        {/* the name follows the chip, 8 after the caret (AccountMenuCompactShowNameCaret, kol-fxr 2026-12-03: after the
          * name the disc lay over its last letters) */}
        {showName && <span className="kol-account-name ml-1 min-w-0 truncate">{name}</span>}
      </button>
    )
  }
  const avatar = (initial || src) ? <Avatar initial={initial} src={src} alt="" size="xs" /> : null
  if (showName) {
    return (
      <Menu align={align} offset={8} minWidth={200} items={items} className={`min-w-0 flex-1 ${className}`.trim()}
        trigger={({ open, props }) => (
          <MenuTrigger open={open} leading={avatar ?? <IconGlyph name="user" size={16} />} aria-label={name} {...props} className="w-full min-w-0 justify-start">{name}</MenuTrigger>
        )} />
    )
  }
  return (
    <Menu align={align} offset={8} minWidth={200} items={items} className={className}
      trigger={({ open, props }) => (
        <MenuTrigger open={open} iconOnly="user" iconComponent={avatar ?? undefined} aria-label={name} {...props} />
      )} />
  )
}
