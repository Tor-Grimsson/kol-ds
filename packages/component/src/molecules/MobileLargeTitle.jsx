/**
 * MobileLargeTitle — A phone screen's title. kol-fxr's MobileLargeTitle (lifted 2026-12-09, plan-2026-12-08-ds-owns-the-ui
 * 3.2): Inter 34 / 41 bold, 41 tall. `muted` while a card stands over the screen.
 *
 * @param {ReactNode} children
 * @param {boolean}   [muted=false]
 * @param {string}    [className]  places it
 */
export default function MobileLargeTitle({ children, muted = false, className = '' }) {
  return <h1 className={`m-0 w-fit font-[family-name:var(--kol-font-family-sans)] text-[34px] leading-[41px] font-bold whitespace-nowrap ${muted ? 'text-oq-64' : 'text-surface-on-primary'} ${className}`} data-mobile-large-title>{children}</h1>
}
