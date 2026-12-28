import { Children, cloneElement, isValidElement, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'

const SIZE_MAP = {
  xs: 'w-5 h-5 kol-helper-10',
  24: 'w-6 h-6 kol-helper-10',
  sm: 'w-8 h-8 kol-helper-12',
  md: 'w-10 h-10 kol-helper-14',
  lg: 'w-14 h-14 kol-helper-16',
  xl: 'w-24 h-24 kol-helper-20',
}

const DOT_MAP = {
  xs: 'size-1.5',
  24: 'size-1.5',
  sm: 'size-2.5',
  md: 'size-3',
  lg: 'size-3.5',
  xl: 'size-5',
}

const OVERLAP_MAP = {
  xs: '-space-x-1',
  24: '-space-x-1.5',
  sm: '-space-x-2',
  md: '-space-x-2.5',
  lg: '-space-x-3.5',
  xl: '-space-x-6',
}

const CUT = 'ring-2 ring-[color:var(--kol-page-ground,var(--kol-surface-primary))]'

/**
 * Avatar: A person or team in a disc. A person or a team as a photo or initials in a disc.
 *
 * @param {string}                        initial                         the letters shown without a photo, or when it does not load
 * @param {string}                        [src]                           the photo
 * @param {string}                        [alt='']                        the photo in words
 * @param {'xs'|'24'|'sm'|'md'|'lg'|'xl'} [size='sm']                     20, 24, 32, 40, 56 or 96 across
 * @param {boolean}                       [square=false]                  a square with the field's corners, where it stands beside a box of its height (a clock)
 * @param {boolean}                       [dot=false]                     a green dot at the corner, for someone who is online
 * @param {boolean}                       [ring=false]                    a thin line around the disc
 * @param {Function}                      [onRemove]                      makes it a button that removes the picture, with an x on hover
 * @param {string}                        [removeLabel='Remove picture']  the name of that button
 * @param {string}                        [className]                     extra classes
 */
export default function Avatar({ initial, src, alt = '', size = 'sm', square = false, dot = false, ring = false, onRemove, removeLabel = 'Remove picture', className = '' }) {
  const sizeCls = SIZE_MAP[size] ?? SIZE_MAP.sm
  const [failed, setFailed] = useState(false)
  const ringCls = ring ? ' outline-1 -outline-offset-1 outline-[color:var(--kol-avatar-ring,var(--kol-ui-line,var(--kol-oq-08)))]' : ''
  const wrapped = onRemove || dot
  const shell = `kol-avatar ${square ? 'rounded-[var(--kol-radius-4)]' : 'rounded-full'} bg-[var(--kol-avatar-bg,var(--kol-surface-secondary))] shrink-0 ${sizeCls}${ringCls} ${wrapped ? '' : className}`

  const disc = src && !failed ? (
    <img
      src={src}
      alt={alt}
      className={`${shell} object-cover`}
      onError={() => setFailed(true)}
    />
  ) : (
    <span
      className={`${shell} inline-flex items-center justify-center text-emphasis font-inter font-semibold`}
    >
      {initial}
    </span>
  )

  if (!onRemove && !dot) return disc

  const mark = dot && <span aria-hidden="true" className={`absolute right-0 bottom-0 rounded-full bg-[var(--ui-success)] ${CUT} ${DOT_MAP[size] ?? DOT_MAP.sm}`} />

  if (!onRemove) {
    return (
      <span className={`relative inline-flex shrink-0 rounded-full ${className}`.trim()}>
        {disc}
        {mark}
      </span>
    )
  }

  return (
    <button
      type="button"
      aria-label={removeLabel}
      onClick={onRemove}
      className={`group relative inline-flex shrink-0 cursor-pointer rounded-full border-0 p-0 bg-transparent outline-none focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[var(--kol-focus-ring)] ${className}`}
    >
      {disc}
      <span className="kol-overlay-scrim absolute inset-0 inline-flex items-center justify-center rounded-full text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        <IconLoader name="x" size={size === 'xs' || size === '24' ? 12 : 16} />
      </span>
      {mark}
    </button>
  )
}

/**
 * AvatarGroup: Avatars that overlap, ending in a count.
 *
 * @param {ReactNode}                     children     the avatars
 * @param {number}                        [max]        how many to show; the rest become a `+3` disc
 * @param {'xs'|'24'|'sm'|'md'|'lg'|'xl'} [size='sm']  the size of every avatar in it
 * @param {string}                        [className]  extra classes
 */
export function AvatarGroup({ children, max, size = 'sm', className = '' }) {
  const all = Children.toArray(children).filter(isValidElement)
  const shown = max != null ? all.slice(0, max) : all
  const rest = all.length - shown.length
  return (
    <div className={`flex items-center ${OVERLAP_MAP[size] ?? OVERLAP_MAP.sm} ${className}`.trim()}>
      {shown.map((child) => cloneElement(child, { size, className: `${CUT} ${child.props.className ?? ''}`.trim() }))}
      {rest > 0 && <Avatar initial={`+${rest}`} size={size} className={CUT} />}
    </div>
  )
}
