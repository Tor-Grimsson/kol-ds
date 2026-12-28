import Avatar from '../atoms/Avatar.jsx'
import { Menu, MenuTrigger } from './Menu.jsx'
import IconGlyph from '../utilities/IconGlyph.jsx'

/**
 * AccountMenu: The account's picture and its menu.
 *
 * The trigger is the Avatar when there is an `initial` or a `src`, else the user icon. A Sign out row takes `tone: 'danger'`.
 *
 * @param {string} [initial] the avatar's letter
 * @param {string} [src] the avatar's picture
 * @param {string} [name=Account] names the trigger, and is its text with `showName`
 * @param {Array} [items=[]] Menu's rows
 * @param {'start'|'end'} [align=end] which edge the list keeps with the trigger
 * @param {boolean} [compact] the small chip with a chevron; with `items` it opens them, without it has no menu of its own and other props land on its button
 * @param {boolean} [showName=false] the name inside the trigger, after the picture
 * @param {string} [detail] a second line under the name, such as a mail address; with it the trigger is 40 high, the picture 32 and a chevron stands at its right end
 * @param {string} [className] on the root
 */
export default function AccountMenu({ initial, src, name = 'Account', items = [], align = 'end', size = 'xs', className = '', compact, showName = false, detail, ...rest }) {
  if (compact) {
    const chip = (props) => (
      <button type="button" aria-label={name} aria-haspopup="menu" data-account-chip
        className={`kol-account-chip inline-flex ${showName ? 'min-w-0 flex-1' : 'shrink-0'} items-center gap-1 rounded-full outline-none focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-offset-1 ${className}`.trim()} {...rest} {...props}>
        <Avatar initial={initial} src={src} size="xs" />
        <span className="kol-account-chip-caret inline-flex shrink-0 items-center justify-center rounded-full">
          <IconGlyph name="chevron-down" size={12} />
        </span>
        {showName && <span className="kol-account-name ml-1 min-w-0 truncate">{name}</span>}
      </button>
    )
    if (!items.length) return chip()
    return <Menu align={align} offset={8} minWidth={200} items={items} trigger={({ open, props }) => chip({ ...props, 'aria-expanded': open })} />
  }
  const tall = detail != null
  const avatar = tall ? <Avatar initial={initial ?? <IconGlyph name="user" size={16} />} src={src} alt="" size="sm" /> : (initial || src) ? <Avatar initial={initial} src={src} alt="" size="xs" /> : null
  if (showName) {
    return (
      <Menu align={align} offset={8} minWidth={200} items={items} className={`min-w-0 flex-1 ${className}`.trim()}
        trigger={({ open, props }) => (
          <MenuTrigger open={open} size={tall ? 'lg' : 'xs'} chevron={tall} leading={avatar ?? <IconGlyph name="user" size={16} />} aria-label={name} {...props} className={`w-full min-w-0 justify-start ${tall ? 'pl-1! [&>span]:w-full [&>span]:justify-between' : ''}`.trim()}>
            {tall ? (
              <span className="flex min-w-0 flex-col text-left">
                <span className="kol-ui-document truncate">{name}</span>
                {detail && <span className="kol-ui-help truncate text-oq-64">{detail}</span>}
              </span>
            ) : name}
          </MenuTrigger>
        )} />
    )
  }
  return (
    <Menu align={align} offset={8} minWidth={200} items={items} className={className}
      trigger={({ open, props }) => (
        <MenuTrigger open={open} size={tall ? 'lg' : 'xs'} iconOnly="user" iconComponent={avatar ?? undefined} aria-label={name} {...props} />
      )} />
  )
}
