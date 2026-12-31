import { useRef } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import MobileThumbnail from '../atoms/MobileThumbnail.jsx'

/**
 * MobileFileRow: A file or folder as a phone row. A file or folder as a row on a phone. kol-fxr's MobileFileRow (lifted 2026-12-09): the cover
 * (MobileThumbnail), the name (17 / 21) over its folder (13 / 16, muted), both at weight 450, the star when starred; 64 tall, 16 apart. A tap
 * opens; a press held 500 ms asks for the row's menu (`onLongPress(rect)`, the row's box) and the tap that ends it opens
 * nothing.
 *
 * `variant="card"` stands it up: 162 wide, the 92 high cover over the name (13 / 16) and its folder (13 / 16, muted).
 *
 * @param {'card'}  [variant]  a card in place of a row; no star
 * @param {string}  [src]
 * @param {string} [glyph]
 * @param {ReactNode} [media]  the card's picture as a node of its own shape, in place of the cover
 * @param {boolean} [folder]  the cover's (MobileThumbnail)
 * @param {ReactNode} name
 * @param {ReactNode} [sub]
 * @param {boolean} [starred=false]
 * @param {Function} [onClick]
 * @param {Function} [onLongPress]
 */
export default function MobileFileRow({ variant, src, glyph, media, folder = false, name, sub, starred = false, onClick, onLongPress, ...rest }) {
  const timer = useRef(null)
  const self = useRef(null)
  const ask = () => onLongPress(self.current.getBoundingClientRect())
  const held = useRef(false)
  const down = () => { held.current = false; if (onLongPress) timer.current = setTimeout(() => { held.current = true; ask() }, 500) }
  const up = () => clearTimeout(timer.current)
  if (variant === 'card') {
    return (
      <button ref={self} type="button" data-mobile-file-card
        onPointerDown={down} onPointerUp={up} onPointerLeave={up} onPointerCancel={up} onContextMenu={onLongPress && ((e) => { e.preventDefault(); if (!held.current) { held.current = true; ask() } })}
        onClick={() => { if (!held.current) onClick?.() }}
        className={`flex w-[162px] shrink-0 flex-col items-start text-left font-[family-name:var(--kol-font-family-sans)] outline-none ${sub ? 'gap-1' : 'gap-2'}`} {...rest}>
        {media ? <span className="block w-full">{media}</span> : <MobileThumbnail src={src} glyph={glyph} folder={folder} wide />}
        <span className="w-full truncate text-(length:--kol-phone-text-2) leading-(--kol-phone-text-2-lh) [font-weight:var(--kol-phone-weight)] text-surface-on-primary" data-name>{name}</span>
        {sub && <span className="w-full truncate text-(length:--kol-phone-text-2) leading-(--kol-phone-text-2-lh) [font-weight:var(--kol-phone-weight)] text-oq-64">{sub}</span>}
      </button>
    )
  }
  return (
    <button ref={self} type="button" className="flex h-16 w-full shrink-0 items-center gap-4 text-left font-[family-name:var(--kol-font-family-sans)] outline-none select-none [-webkit-touch-callout:none]"
      onPointerDown={down} onPointerUp={up} onPointerLeave={up} onPointerCancel={up} onContextMenu={(e) => { e.preventDefault(); if (onLongPress && !held.current) { held.current = true; ask() } }}
      onClick={() => { if (!held.current) onClick?.() }} data-mobile-file-row {...rest}>
      <MobileThumbnail src={src} glyph={glyph} folder={folder} />
      <span className="flex min-w-0 flex-1 flex-col gap-[2px] overflow-hidden">
        <span className="truncate text-(length:--kol-phone-title) leading-(--kol-phone-title-lh) [font-weight:var(--kol-phone-weight)] text-surface-on-primary" data-name>{name}</span>
        {sub && <span className="truncate text-(length:--kol-phone-text-2) leading-(--kol-phone-text-2-lh) [font-weight:var(--kol-phone-weight)] text-oq-64">{sub}</span>}
      </span>
      {starred && <span className="shrink-0 text-(--kol-status-starred)"><IconLoader name="star-solid" size={24} /></span>}
    </button>
  )
}
