/**
 * StatusBar — A document's status bar along its foot. a document's status along its foot (Folio's StatusBar, 2026-11-22): the counts on the left, the host's
 * cells on the right (the format, the language, the zoom, the encoding). It holds no state; the cells are the host's.
 * Spaces in `left` are kept (Folio spaces its counts with them). One bar (plan-2026-11-29-one-set-fold W4 run 1): 32 high
 * on the rail ground, the rail line over it (`--kol-rail-line`, set by the theme), the help voice (11 / 15), the counts
 * in oq-64; chrome in kol-theme `.kol-status-bar`. Folio's own bar (40, 56 in) went to
 * `_tmp/2026-11-29-one-set-fold/StatusBar.pre-w4a.jsx`; `variant="kolbox"` and `"folio"` are accepted and draw this one.
 *
 *   <StatusBar left="212 words      1,204 characters      18 lines">
 *     <Dropdown ... /><span>UTF-8      LF</span>
 *   </StatusBar>
 *
 * @param {'page'} [variant] - `page`: the bar under a page (40 high, 24 in, no rule); unset, the 32 bar
 * @param {ReactNode} [left] - The text on the left
 * @param {ReactNode} [children] - The right-hand cells, 16 apart
 * @param {string} [className] - Extra classes on the bar
 */
/* `variant="page"` (kol-fxr's writer's own bar, carried 2026-12-06 for folio's writer, plan-2026-12-06-folio-home 4.2):
 * the bar under a page, 40 high, 24 in at each side as the page is, its cells 24 apart, on the rail ground with no rule
 * over it, in the weight of the frame it sits in (`.kol-status-bar--page`). Any other word draws the 32 bar. */
export default function StatusBar({ variant, left, children, className = '' }) {
  const page = variant === 'page'
  return (
    <div className={`kol-status-bar flex shrink-0 items-center justify-between whitespace-pre ${page ? 'kol-status-bar--page h-10 gap-6 px-6' : 'h-8 gap-4 border-t pr-2 pl-3'} ${className}`.trim()}>
      <p className="kol-status-bar-left min-w-0 overflow-hidden text-ellipsis">{left}</p>
      <div className={`flex shrink-0 items-center ${page ? 'gap-6' : 'gap-4'}`}>{children}</div>
    </div>
  )
}
