import { IconLoader } from '@kolkrabbi/kol-icons'

/**
 * FloatingGrip: The corner you drag to resize. It goes in a part that floats, with `useFloating`'s `grip`:
 * `<FloatingGrip {...grip} />`. The part it stands in needs a position of its own.
 *
 * @param {Function} onResize  `(event) => void`, the press that starts the resize
 * @param {'top-left'|'top-right'|'bottom-left'|'bottom-right'} [corner='bottom-right']  the corner it stands in
 * @param {'boxed'|'bare'|'corner'} [variant='boxed']  the glyph on a ground, the glyph alone, or two short lines in the corner
 */
const AT = {
  'top-left': { place: 'top-1 left-1 cursor-nwse-resize', turn: 'rotate-180' },
  'top-right': { place: 'top-1 right-1 cursor-nesw-resize', turn: '-rotate-90' },
  'bottom-left': { place: 'bottom-1 left-1 cursor-nesw-resize', turn: 'rotate-90' },
  'bottom-right': { place: 'bottom-1 right-1 cursor-nwse-resize', turn: '' },
}

const VARIANT = {
  boxed: 'rounded-(--kol-radius-4) bg-surface-secondary',
  bare: '',
  corner: '',
}

export default function FloatingGrip({ onResize, corner = 'bottom-right', variant = 'boxed' }) {
  const { place, turn } = AT[corner] ?? AT['bottom-right']
  return (
    <span aria-hidden data-floating-grip={corner} onPointerDown={onResize}
      className={`absolute z-10 flex size-4 touch-none items-center justify-center ${VARIANT[variant] ?? VARIANT.boxed} text-oq-64 hover:text-emphasis ${place}`}>
      {variant === 'corner'
        ? <span className={`size-2 border-r border-b border-current ${turn}`} />
        : <IconLoader name="resize-grip" size={12} className={turn} />}
    </span>
  )
}
