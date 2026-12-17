/**
 * RailHeader — A rail's title row, with a line under the title and its actions.
 *
 * @param {ReactNode} [title]           the title
 * @param {ReactNode} [subtitle]        under the title, or at its right on a docked `md` header
 * @param {ReactNode} [actions]         buttons before the close
 * @param {boolean}   [docked=false]    the header of a docked rail
 * @param {ReactNode} [leading]         a docked header: before the title
 * @param {'md'|'sm'} [size='md']       a docked header: one row 48 high, or the title over the subtitle
 * @param {string}    [className]       extra classes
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
