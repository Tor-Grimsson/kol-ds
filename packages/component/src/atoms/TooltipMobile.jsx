/**
 * TooltipMobile — A phone's tap-to-dismiss hint. kol-fxr's TooltipMobile (lifted 2026-12-09): the accent pill, 44 high, 12
 * in, its words centred (11 / 13 medium, on-accent). A tap dismisses it (`onClick`). Not `Tooltip`, which names a control
 * on hover.
 *
 * @param {ReactNode} children
 * @param {Function}  [onClick]
 * @param {string}    [className]  places and sizes it
 */
export default function TooltipMobile({ children, onClick, className = '' }) {
  return (
    <button type="button" onClick={onClick} className={`flex h-11 items-center justify-center overflow-hidden rounded-full bg-accent-primary px-3 font-[family-name:var(--kol-font-family-sans)] outline-none ${className}`} data-tooltip-mobile>
      <span className="flex-1 text-center text-[11px] leading-[13px] font-medium text-(--kol-accent-on-primary)">{children}</span>
    </button>
  )
}
