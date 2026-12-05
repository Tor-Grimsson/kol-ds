import { useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'

const SIZE_MAP = {
  /* xs — a rail glyph's 20 (HubAccountRow, kol-fxr 2026-10-28: the signed-in row draws the user where the glyph sits) */
  xs: 'w-5 h-5 kol-helper-10',
  /* 24 — no size name owns 24 (09-sizes: an unnamed height is named by its px, `--kol-ctl-24`); kol-fxr's Home rail logo, 2026-12-03 */
  24: 'w-6 h-6 kol-helper-10',
  sm: 'w-8 h-8 kol-helper-12',
  md: 'w-10 h-10 kol-helper-14',
  lg: 'w-14 h-14 kol-helper-16',
  xl: 'w-24 h-24 kol-helper-20',
}

/**
 * Avatar — Initials or a photo in a disc. the initials disc, or a photo at the same geometry.
 *
 * `src` was added when the ArticleHeader reconciliation (2026-08-15) found the
 * consumer hand-rolling `<img className="w-12 h-12 rounded-full object-cover">`
 * beside a grey-circle fallback, because the atom did initials only. The size
 * ladder is the atom's to own — a caller writing its own w-/h- pair is how a
 * fifth avatar size gets invented. Falls back to the initial on a broken src,
 * so a dead photo URL degrades to the disc instead of a torn-image glyph.
 *
 * @param {string} initial   glyph shown when there is no photo
 * @param {string} [src]     resolved image src — the consumer resolves it, this
 *                           atom never builds a URL
 * @param {string} [alt='']  photo alt text
 * @param {'xs'|'24'|'sm'|'md'|'lg'|'xl'} [size='sm']  `xs` is 20, a rail row's glyph; `24` the 24 disc
 * @param {boolean} [ring=false]  a 1px line inside the disc, so the disc measures its size (was outside); its colour `--kol-avatar-ring`, unset the ui line (kolbox the ink at 40%)
 * @param {() => void} [onRemove]  the avatar becomes a button that removes; an x over a scrim shows on hover and focus
 * @param {string} [removeLabel='Remove picture']  the button's name
 */
export default function Avatar({ initial, src, alt = '', size = 'sm', ring = false, onRemove, removeLabel = 'Remove picture', className = '' }) {
  const sizeCls = SIZE_MAP[size] ?? SIZE_MAP.sm
  const [failed, setFailed] = useState(false)
  /* inside the disc (AvatarRingInsideAndAccountChip, kol-fxr 2026-12-04, Figma's 1px inset line at white 40%): an outline
   * pulled in by its width, so it draws over a photo too and the disc measures its size. Its colour is the theme's
   * (`--kol-avatar-ring`, kolbox the ink at 40%); unset the ui line it always was (ruled 2026-12-05) */
  const ringCls = ring ? ' outline-1 -outline-offset-1 outline-[color:var(--kol-avatar-ring,var(--kol-ui-line,var(--kol-oq-08)))]' : ''
  const shell = `kol-avatar rounded-full bg-surface-secondary shrink-0 ${sizeCls}${ringCls} ${onRemove ? '' : className}`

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

  if (!onRemove) return disc

  /* the remove form (kol-fxr's Profile window, 2026-12-03): FieldRow's scrim disc and x, shown on hover and focus */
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
    </button>
  )
}
