/* taxonomy-ok: molecule — the rail kit's title line */

/**
 * RailHeader — The rail's title line with its actions. the rail kit's title line (RailKit 2026-10-24): title (helper-14 uppercase), a subtitle, the header's
 * actions before the × (which Rail draws). The node Rail's `header` slot takes it; SettingsPanel wears it.
 *
 * `docked` (kolbox's rail header, W31.2 batch 5; a plain boolean since plan-2026-11-29-one-set-fold W4 run 1): the header
 * of a `Rail mode="docked"`, with `leading` and `size` md · sm (below). Chrome in kol-theme `.kol-rail-header--docked`.
 * `variant="kolbox"` and `"folio"` are accepted and draw it (the retirement ledger).
 *
 * @param {boolean} [docked=false]
 * @param {ReactNode} [title] · {ReactNode} [subtitle] · {ReactNode} [actions] · {string} [className]
 */
const THEME_WORDS = ['kolbox', 'folio']

export default function RailHeader({ docked, variant, title, subtitle, actions, leading, size = 'md', className = '' }) {
  /* docked (kolbox's RailHeader, plan-2026-11-18-kolbox-system W31.2 batch 5, 2026-11-18, carried from
   * apps/kolbox/src/ui/RailHeader.jsx): a `leading` slot, the title, the `subtitle` as a quiet meta line at the right,
   * the actions; inset 16. `size` md the plain header (48 high), sm the document header (the file's RailHeader 61:11315:
   * 64 high as Figma's, the title on the document voice 13 / 22; below). */
  if (docked ?? THEME_WORDS.includes(variant)) {
    const sm = size === 'sm'
    return (
      <div className={`kol-rail-header--docked flex items-center ${sm ? 'items-start! gap-2 pt-[13px] pb-2 pr-2 pl-4' : 'h-12 gap-2 px-4'} ${className}`.trim()} data-rail-header data-rail-head>
        {leading}
        {sm ? (
          /* sm, the document header: the subtitle is a quiet line UNDER the title, as his reference draws it (2026-11-19);
             the header grows by that line only when there is one. As Figma's file header measures (plan-2026-11-23-editor-
             measured-against-figma W3): 240 x 64, the title row 22 at 13 down, 5 to the line, the line 16, 8 under it; 16
             left, 8 right, the actions 8 down. 64 since 2026-12-06 (kol-fxr's audit 2026-12-03 re-measured Figma's file
             header at 240 by 64, its image 67; was 65, 9 under the line) */
          <span className="flex! h-auto! min-w-0 flex-1 flex-col">
            <span className="kol-rail-header-title--sm flex h-[22px] min-w-0 items-center">{title}</span>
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
