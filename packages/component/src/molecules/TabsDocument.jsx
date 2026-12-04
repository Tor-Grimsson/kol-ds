import Button from '../atoms/Button.jsx'
import IconGlyph from '../utilities/IconGlyph.jsx'
import { Tooltip } from '../utilities/Popover.jsx'

/**
 * TabsDocument — A strip of open documents. One tab per open document (its glyph, its name, its close), the current one
 * on its own ground, a plus after the last that opens a new one (plan-2026-11-22 folio-on-kolbox; drawn after Figma's
 * desktop tab strip, his reference). Holds no document state and no router: the host passes the tabs and answers the
 * callbacks. `TabsRow` switches views inside a page; this strip switches documents, so it carries close, unsaved, open
 * beside and drag, which TabsRow does not.
 *
 * A tablist of tabs: arrow keys, Home and End move between the tabs (Enter or Space opens one); each tab's close button
 * is in the Tab order, named "Close <name>" (or `closeLabel`). A middle press on a tab closes it, as a browser's does.
 *
 *   <TabsDocument tabs={[{ value: '/a', label: 'notes.md', icon: 'file-md', dirty: true }]}
 *     value="/a" onChange={open} onClose={close} onNew={create} />
 *
 * ONE STRIP (plan-2026-11-29-one-set-fold W3 run 2): a 40 strip on the strip's ground with its line under it, tabs in the UI
 * text, the current one on the active wash, the others flat in oq-64; the glyph 16, the close an icon Button; an unsaved
 * tab shows a dot in the close's place until hovered. Its look is `--kol-doctabs-*` (kol-theme `.kol-tabs-document`): the
 * default theme draws the secondary surface, kolbox the panel ground, the field line and wash (light: the top rail's track
 * pair, canvas strip and ground tab).
 * @param {'kolbox'|'folio'} [variant] - accepted and nothing (on the retirement ledger). Folio's own strip (44 high, 56 in,
 *   a text "New", the green chain line) went to `_tmp/2026-11-29-one-set-fold/TabsDocument.pre-w3b.jsx`
 * @param {Array<{ value: string, label: string, icon?: string, dirty?: boolean }>} tabs - The open documents, in order.
 *   `icon` is the document kind's glyph by your icons' name (`file` when unset); `dirty` shows the unsaved dot
 * @param {string} [value] - The current tab's value
 * @param {(value: string) => void} [onChange] - A tab pressed (the current one included, as Folio's tab button is)
 * @param {(value: string) => void} [onClose] - A tab's close pressed; no close button without it
 * @param {() => void} [onNew] - The plus after the last tab; none without it
 * @param {string} [newLabel='New'] - The plus's name
 * @param {string} [paired] - The tab open beside the current one (a split): drawn on the current ground
 * @param {(value: string) => void} [onOpenBeside] - A tab's "Open beside" button (shown on hover, not on the current or the
 *   paired tab); none without it
 * @param {() => void} [onCloseSplit] - With `paired`, a "Close split" button after the tabs
 * @param {(event: MouseEvent, tab: object) => void} [onTabContextMenu] - A tab's context menu; the host opens its menu
 * @param {(event: DragEvent, tab: object) => void} [onTabDragStart] - Makes the other tabs draggable (not the current one);
 *   the host sets the drag data
 * @param {object} [dragRegion] - Attributes spread on the strip and on its empty space after the tabs (TabsDocumentPinnedTabAndDragRegion,
 *   kol-fxr 2026-12-03: `{ 'data-tauri-drag-region': '' }` drags the desktop window); KOL names no platform
 * @param {number|string} [inset] - Space before the first tab (a number is px): the desktop window's traffic lights
 * A tab's `pinned` (2026-12-03): icon only, a 40 square, its `label` the tooltip and its name; no close, not draggable; in the
 *   arrow keys as any tab
 * @param {string|((tab: object) => string)} [closeLabel] - Every close's name, or a function of the tab
 *   (TabsDocumentCloseLabelAndMiddlePress, kol-fxr 2026-12-03: fxr's "Close tab"); unset `Close <label>`
 * @param {boolean} [shrink] - The tabs shrink to fit the strip (to 64 each, the glyph and the close) before it scrolls,
 *   as fxr's desktop strip; unset they keep their width and the strip scrolls
 * @param {ReactNode} [trailing] - A node drawn inside the strip after its empty run, at the right edge, on the strip's ground
 *   and over its line (TabsDocumentTrailingSlot, kol-fxr 2026-12-03: the list of open tabs)
 * @param {string} [ariaLabel='Open documents'] - Names the tablist
 * @param {string} [className] - Extra classes on the strip
 */
export default function TabsDocument({
  variant, // eslint-disable-line no-unused-vars
  tabs = [], value, onChange, onClose, onNew, newLabel = 'New', paired,
  onOpenBeside, onCloseSplit, onTabContextMenu, onTabDragStart, ariaLabel = 'Open documents', className = '', accent,
  dragRegion, inset, closeLabel, shrink = false, trailing,
}) {
  const focusable = tabs.some((t) => t.value === value) ? value : tabs[0]?.value
  /* arrows, Home and End move the focus between the tabs; the host opens one on Enter or Space (the tab is a button) */
  const onKeyDown = (e) => {
    const all = [...e.currentTarget.querySelectorAll('[role="tab"]')]
    const at = all.indexOf(document.activeElement)
    if (at < 0) return
    const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: all.length - 1 }[e.key]
    if (to == null) return
    e.preventDefault()
    all[(to + all.length) % all.length]?.focus()
  }
  const cell = (t) => ({
    /* a middle press closes the tab (its mousedown kept from starting the browser's autoscroll) */
    onMouseDown: onClose && !t.pinned ? (e) => { if (e.button === 1) e.preventDefault() } : undefined,
    onAuxClick: onClose && !t.pinned ? (e) => { if (e.button === 1) onClose(t.value) } : undefined,
    onContextMenu: onTabContextMenu ? (e) => onTabContextMenu(e, t) : undefined,
    draggable: Boolean(onTabDragStart) && t.value !== value && !t.pinned,
    onDragStart: onTabDragStart ? (e) => onTabDragStart(e, t) : undefined,
  })
  const tabProps = (t) => ({
    type: 'button', role: 'tab', 'aria-selected': t.value === value, tabIndex: t.value === focusable ? 0 : -1,
    onClick: () => onChange?.(t.value),
  })

  return (
    <div data-accent={accent === 'secondary' ? accent : undefined} role="tablist" aria-label={ariaLabel} onKeyDown={onKeyDown} {...dragRegion}
      style={inset != null ? { paddingLeft: typeof inset === 'number' ? `${inset}px` : inset } : undefined}
      className={`kol-tabs-document relative flex h-10 shrink-0 items-stretch overflow-x-auto [scrollbar-width:none] after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:content-[''] ${className}`.trim()}>
      {tabs.map((t) => {
        const on = t.value === value
        const lit = on || t.value === paired
        const closeShown = on && !t.dirty
        if (t.pinned) {
          return (
            <div key={t.value} role="presentation" {...cell(t)} className={`kol-tabs-document-tab${lit ? ' is-active' : ''} relative flex size-10 shrink-0 items-center justify-center`}>
              <Tooltip asChild label={t.label}>
                <button {...tabProps(t)} aria-label={t.label} className="kol-tabs-document-label flex size-10 items-center justify-center outline-none focus-visible:outline-solid focus-visible:outline-1">
                  <IconGlyph name={t.icon || 'file'} className="kol-tabs-document-glyph" />
                </button>
              </Tooltip>
            </div>
          )
        }
        return (
          <div key={t.value} role="presentation" {...cell(t)}
            className={`kol-tabs-document-tab${lit ? ' is-active' : ''} group relative flex ${shrink ? 'min-w-16 shrink' : 'shrink-0'} items-center gap-1 pr-2 pl-3`}>
            <button {...tabProps(t)} className="kol-tabs-document-label flex min-w-0 items-center gap-2 self-stretch outline-none focus-visible:outline-solid focus-visible:outline-1">
              <IconGlyph name={t.icon || 'file'} className="kol-tabs-document-glyph" />
              <span className="max-w-[220px] truncate">{t.label}</span>
            </button>
            {onOpenBeside && !lit && (
              <Button iconOnly="panel-right" aria-label={`Open ${t.label} beside`} onClick={() => onOpenBeside(t.value)}
                className="opacity-0 group-hover:opacity-100 focus-visible:opacity-100" />
            )}
            {onClose && (
              <span className="kol-tabs-document-slot relative flex items-center justify-center">
                {t.dirty && <span aria-label="Unsaved changes" role="img" className="kol-tabs-document-dot pointer-events-none absolute size-1.5 rounded-full group-hover:opacity-0 group-focus-within:opacity-0" />}
                <Button iconOnly="x" aria-label={typeof closeLabel === 'function' ? closeLabel(t) : closeLabel ?? `Close ${t.label}`} onClick={() => onClose(t.value)}
                  className={closeShown ? '' : 'opacity-0 group-hover:opacity-100 group-focus-within:opacity-100'} />
              </span>
            )}
          </div>
        )
      })}
      {paired && onCloseSplit && (
        <span className="flex shrink-0 items-center px-2">
          <Button tone="ghost" iconLeft="panel-right" onClick={onCloseSplit}>Close split</Button>
        </span>
      )}
      {onNew && (
        <span className="flex shrink-0 items-center px-2">
          <Button iconOnly="plus" aria-label={newLabel} onClick={onNew} />
        </span>
      )}
      {dragRegion && <span aria-hidden="true" className="min-w-0 flex-1" {...dragRegion} />}
      {trailing && <span className="sticky right-0 ml-auto flex shrink-0 items-center bg-inherit px-2">{trailing}</span>}
    </div>
  )
}
