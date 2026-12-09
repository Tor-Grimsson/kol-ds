import { IconLoader } from '@kolkrabbi/kol-icons'

/**
 * MobileTitlePill — An open file's name on a phone. kol-fxr's MobileTitlePill (lifted 2026-12-09): 44 high on oq-16, 96
 * wide as drawn and wider with a longer name, to 219 (the room before the actions pill), past which the name is cut; the
 * file's name (15 / 18 medium) over the page's (12 / 15, muted) and its chevron. A press opens the page picker.
 *
 * @param {ReactNode} name
 * @param {ReactNode} [page]
 * @param {Function}  [onClick]
 */
export default function MobileTitlePill({ name, page, onClick, ...rest }) {
  return (
    <button type="button" onClick={onClick} className="flex h-11 max-w-[219px] min-w-24 shrink-0 flex-col items-center justify-center overflow-hidden rounded-full bg-(--kol-oq-16) px-4 font-[family-name:var(--kol-font-family-sans)] outline-none" data-mobile-title-pill {...rest}>
      <span className="max-w-full truncate text-[15px] leading-[18px] font-medium text-surface-on-primary">{name}</span>
      <span className="flex max-w-full items-center gap-1 text-oq-64">
        <span className="truncate text-[12px] leading-[15px]" data-page-name>{page}</span>
        <IconLoader name="chevron-down" size={12} />
      </span>
    </button>
  )
}
