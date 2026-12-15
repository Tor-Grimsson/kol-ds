/* taxonomy-ok: molecule — the rail kit's title line */

/**
 * RailHeader — The rail's title line with its actions. the rail kit's title line (RailKit 2026-10-24): title (helper-14 uppercase), a subtitle, the header's
 * actions before the × (which Rail draws). The node Rail's `header` slot takes it; SettingsPanel wears it.
 *
 * `docked` (kolbox's rail header, W31.2 batch 5; a plain boolean since plan-2026-11-29-one-set-fold W4 run 1): the header
 * of a `Rail mode="docked"`, with `leading` and `size` md · sm (below). Chrome in kol-theme `.kol-rail-header--docked`.
 *
 * @param {boolean} [docked=false]
 * @param {ReactNode} [title] · {ReactNode} [subtitle] · {ReactNode} [actions] · {string} [className]
 */
export default function RailHeader({ docked, title, subtitle, actions, leading, size = 'md', className = '' }) {
  if (docked) {
    const sm = size === 'sm'
    return (
      <div className={`kol-rail-header--docked flex items-center ${sm ? 'items-start! gap-2 pt-[13px] pb-2 pr-2 pl-4' : 'h-12 gap-2 px-4'} ${className}`.trim()} data-rail-header data-rail-head>
        {leading}
        {sm ? (
          <span className="flex! h-auto! min-w-0 flex-1 flex-col">
            <span className="kol-rail-header-title--sm flex h-5.5 min-w-0 items-center">{title}</span>
            {subtitle && <span className="kol-rail-header-sub truncate">{subtitle}</span>}
          </span>
        ) : (
          <>
            <span className="kol-rail-header-title--md min-w-0 truncate">{title}</span>
            <span className="kol-rail-header-meta min-w-0 flex-1 truncate text-right">{subtitle}</span>
          </>
        )}
        {actions && <span className={`flex shrink-0 items-center ${sm ? '-mt-[5px]' : '-mr-1'}`}>{actions}</span>}
      </div>
    )
  }
  return (
    <div className={`flex min-w-0 items-center gap-2 ${className}`.trim()} data-rail-head>
      <div className="flex min-w-0 flex-1 flex-col">
        {title && <span className="kol-rail-head-title kol-helper-14">{title}</span>}
        {subtitle && <span className="kol-mono-12 text-meta">{subtitle}</span>}
      </div>
      {actions}
    </div>
  )
}
