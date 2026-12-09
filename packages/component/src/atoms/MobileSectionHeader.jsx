import { IconLoader } from '@kolkrabbi/kol-icons'

/**
 * MobileSectionHeader — A group's title on a phone. kol-fxr's MobileSectionHeader (lifted 2026-12-09): 15 / 18 semibold
 * with its chevron (16) when it opens the group (`onClick`), or `large`, Settings' 17 / 21. A title that opens is pressed
 * on a 44 high band. Not `SectionHeader` (the label row with its rule beneath).
 *
 * @param {ReactNode} children
 * @param {boolean}   [large=false]
 * @param {Function}  [onClick]  the title opens its group
 */
export default function MobileSectionHeader({ children, large = false, onClick }) {
  const words = <span className={`font-semibold whitespace-nowrap ${large ? 'text-[17px] leading-[21px]' : 'text-[15px] leading-[18px]'}`}>{children}</span>
  const font = 'font-[family-name:var(--kol-font-family-sans)]'
  if (!onClick) return <h2 className={`m-0 flex items-center gap-1 text-surface-on-primary ${font}`} data-mobile-section-header>{words}</h2>
  return (
    <button type="button" onClick={onClick} className={`-my-[13px] flex h-11 items-center gap-1 text-surface-on-primary outline-none ${font}`} data-mobile-section-header>
      {words}<IconLoader name="chevron-right" size={16} />
    </button>
  )
}
