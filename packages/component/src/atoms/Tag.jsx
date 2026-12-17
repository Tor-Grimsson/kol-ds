import { IconLoader } from '@kolkrabbi/kol-icons'

const ICON_SIZES = { xs: 8, sm: 10, md: 12, lg: 14 }
const PALETTE = new Set(['blue', 'teal', 'green', 'yellow', 'red', 'orange', 'purple'])

let warned = false

/**
 * Tag — A label. It has no on state and no hover fill; with `href` or `onClick` it underlines on hover, as a link does. A filter that stays on is a Toggle.
 *
 * @param {ReactNode}                                              children             the label
 * @param {string}                                                 [text]               the label, when there are no children
 * @param {'primary'|'secondary'|'inverse'|'tertiary'}             [variant='primary']  filled, a border only, the text color as fill, or a quiet fill
 * @param {'xs'|'sm'|'md'|'lg'}                                    [size='sm']          the size
 * @param {'blue'|'teal'|'green'|'yellow'|'red'|'orange'|'purple'} [color]              a color of its own
 * @param {boolean}                                                [active=false]       deprecated: still drawn for one release and warns in development; use a Toggle
 * @param {boolean}                                                [hash=true]          a # before the label
 * @param {string}                                                 [icon]               an icon before the label
 * @param {number|string}                                          [count]              a number after the label
 * @param {string}                                                 [href]               an address; the label becomes a link
 * @param {Function}                                               [onClick]            makes the label a button
 * @param {Function}                                               [onRemove]           adds an x that removes it
 * @param {string}                                                 [removeLabel]        the name of the x
 * @param {string}                                                 [className]          extra classes
 */
export default function Tag({
  children,
  text,
  variant = 'primary',
  size = 'sm',
  active = false,
  hash = true,
  icon,
  count,
  onRemove,
  removeLabel,
  onClick,
  href,
  color,
  className = '',
  style,
  ...props
}) {
  if (active && import.meta.env?.DEV && !warned) { warned = true; console.warn('Tag: `active` is deprecated and goes in the next release; a filter that stays on is a Toggle') }
  const hue = PALETTE.has(color) ? `var(--kol-palette-${color})` : null
  const Press = href != null ? 'a' : onClick ? 'button' : null
  const split = !!(Press && onRemove)
  const Element = Press && !split ? Press : 'span'
  const iconSize = ICON_SIZES[size] || 12
  const content = children ?? text

  const VARIANTS = {
    primary: 'kol-tag--primary',
    secondary: 'kol-tag--secondary',
    inverse: 'kol-tag--inverse',
    tertiary: 'kol-tag--tertiary',
  }

  const classes = [
    'kol-tag',
    VARIANTS[variant] ?? VARIANTS.primary,
    `kol-tag--${size}`,
    active ? 'is-active' : '',
    hue ? 'kol-tag--hue' : '',
    className
  ].filter(Boolean).join(' ')

  const handleRemove = (e) => {
    e.stopPropagation()
    onRemove?.(e)
  }

  const body = (
    <>
      {icon && <IconLoader name={icon} size={iconSize} />}
      <span>{hash ? '#' : ''}{content}</span>
      {count != null && <span className="kol-tag-count">{count}</span>}
    </>
  )

  return (
    <Element
      {...props}
      type={Element === 'button' ? 'button' : undefined}
      href={Element === 'a' ? href : undefined}
      className={classes}
      style={hue ? { ...style, '--kol-tag-hue': hue } : style}
      onClick={split ? undefined : onClick}
    >
      {split
        ? <Press type={Press === 'button' ? 'button' : undefined} href={Press === 'a' ? href : undefined} onClick={onClick} className="kol-tag-press inline-flex cursor-pointer items-center gap-[inherit] border-0 bg-transparent p-0 font-[inherit] text-[length:inherit] text-inherit">{body}</Press>
        : body}
      {onRemove && (
        <button
          type="button"
          aria-label={removeLabel ?? `Remove ${typeof content === 'string' ? content : text ?? 'tag'}`}
          className="kol-tag-dismiss"
          onClick={handleRemove}
          style={{ marginRight: `${-(iconSize * 5.64 / 24 - 0.75).toFixed(2)}px` }}
        >
          <IconLoader name="x" size={iconSize} />
        </button>
      )}
    </Element>
  )
}
