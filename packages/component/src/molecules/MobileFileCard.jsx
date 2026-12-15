import MobileThumbnail from '../atoms/MobileThumbnail.jsx'

/**
 * MobileFileCard — A file or folder as a phone card. A file or folder as a card on a phone. kol-fxr's MobileFileCard (lifted 2026-12-09): 162 wide, the 92
 * high cover over the name (13 / 16) and, when there is one, its folder (12 / 15, muted); 8 apart without the folder
 * line, 4 with it.
 *
 * @param {string} [src]
 * @param {string} [glyph]
 * @param {boolean} [folder]  the cover's (MobileThumbnail)
 * @param {ReactNode} name
 * @param {ReactNode} [sub]
 * @param {Function} [onClick]
 */
export default function MobileFileCard({ src, glyph, folder = false, name, sub, onClick }) {
  return (
    <button type="button" onClick={onClick} data-mobile-file-card
      className={`flex w-[162px] shrink-0 flex-col items-start text-left font-[family-name:var(--kol-font-family-sans)] outline-none ${sub ? 'gap-1' : 'gap-2'}`}>
      <MobileThumbnail src={src} glyph={glyph} folder={folder} wide />
      <span className="w-full truncate text-[13px] leading-[16px] text-surface-on-primary" data-name>{name}</span>
      {sub && <span className="w-full truncate text-[12px] leading-[15px] text-oq-64">{sub}</span>}
    </button>
  )
}
