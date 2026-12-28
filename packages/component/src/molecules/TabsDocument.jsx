import Button from '../atoms/Button.jsx'
import ButtonBase from '../atoms/ButtonBase.jsx'
import IconGlyph from '../utilities/IconGlyph.jsx'
import { Tooltip } from '../utilities/Popover.jsx'

/**
 * TabsDocument: A strip of open documents. Each with its close, and a plus for a new one.
 *
 * @param {Array}    tabs                `{ value, label, icon, dirty, pinned }` for each open document; `dirty` shows a dot until it is saved, `pinned` shows the icon alone
 * @param {string}   [value]             the document you are on
 * @param {Function} [onChange]          `(value) => void`, a tab is pressed
 * @param {Function} [onClose]           `(value) => void`; without it there are no close buttons
 * @param {Function} [onNew]             the plus is pressed; without it there is no plus
 * @param {string}   [newLabel='New']    the plus's name
 * @param {string}   [paired]            the document open beside the current one
 * @param {Function} [onOpenBeside]      `(value) => void`, a tab's Open beside button
 * @param {Function} [onCloseSplit]      with `paired`, the Close split button
 * @param {Function} [onTabContextMenu]  `(event, tab) => void`, a tab's menu
 * @param {Function} [onTabDragStart]    `(event, tab) => void`; the tabs can be dragged
 * @param {Object}   [dragRegion]        attributes on the strip's empty space, such as a desktop app's drag region
 * @param {string}   [closeLabel]        the close buttons' name, in place of Close and the document's name
 * @param {number|string} [inset]       space before the first tab, such as room for a window's buttons
 * @param {boolean}  [shrink=false]      the tabs narrow to fit before the strip scrolls
 * @param {'sm'|'32'|'md'} [size='md']  as tall as a small control (24), as a medium control (32), or 40
 * @param {ReactNode} [trailing]         something at the strip's right end
 * @param {string}   [ariaLabel='Open documents']  the strip's name
 * @param {string}   [className]         extra classes
 */
export default function TabsDocument({
  tabs = [], value, onChange, onClose, onNew, newLabel = 'New', paired,
  onOpenBeside, onCloseSplit, onTabContextMenu, onTabDragStart, ariaLabel = 'Open documents', className = '',
  dragRegion, inset, closeLabel, shrink = false, size = 'md', trailing,
}) {
  const height = size === 'sm' ? 'h-(--kol-size-xs)' : size === '32' ? 'h-(--kol-size-md)' : 'h-10'
  const square = size === 'sm' ? 'size-(--kol-size-xs)' : size === '32' ? 'size-(--kol-size-md)' : 'size-10'
  const focusable = tabs.some((t) => t.value === value) ? value : tabs[0]?.value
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
    onMouseDown: onClose && !t.pinned ? (e) => { if (e.button === 1) e.preventDefault() } : undefined,
    onAuxClick: onClose && !t.pinned ? (e) => { if (e.button === 1) onClose(t.value) } : undefined,
    onContextMenu: onTabContextMenu ? (e) => onTabContextMenu(e, t) : undefined,
    draggable: Boolean(onTabDragStart) && t.value !== value && !t.pinned,
    onDragStart: onTabDragStart ? (e) => onTabDragStart(e, t) : undefined,
  })
  const tabProps = (t) => ({
    role: 'tab', 'aria-selected': t.value === value, tabIndex: t.value === focusable ? 0 : -1,
    onClick: () => onChange?.(t.value),
  })

  return (
    <div role="tablist" aria-label={ariaLabel} onKeyDown={onKeyDown} {...dragRegion}
      style={inset != null ? { paddingLeft: typeof inset === 'number' ? `${inset}px` : inset } : undefined}
      className={`kol-tabs-document relative flex ${height} shrink-0 items-stretch overflow-x-auto [scrollbar-width:none] after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:content-[''] ${className}`.trim()}>
      {tabs.map((t) => {
        const on = t.value === value
        const lit = on || t.value === paired
        const closeShown = on && !t.dirty
        if (t.pinned) {
          return (
            <div key={t.value} role="presentation" {...cell(t)} className={`kol-tabs-document-tab${lit ? ' is-active' : ''} relative flex ${square} shrink-0 items-center justify-center`}>
              <Tooltip asChild label={t.label}>
                <ButtonBase {...tabProps(t)} hover={false} aria-label={t.label} className={`kol-tabs-document-label flex ${square} items-center justify-center`}>
                  <IconGlyph name={t.icon || 'file'} className="kol-tabs-document-glyph" />
                </ButtonBase>
              </Tooltip>
            </div>
          )
        }
        return (
          <div key={t.value} role="presentation" {...cell(t)}
            className={`kol-tabs-document-tab${lit ? ' is-active' : ''} group relative flex ${shrink ? 'min-w-16 shrink' : 'shrink-0'} items-center gap-1 pr-2 pl-3`}>
            <ButtonBase {...tabProps(t)} hover={false} className="kol-tabs-document-label flex min-w-0 items-center gap-2 self-stretch">
              <IconGlyph name={t.icon || 'file'} className="kol-tabs-document-glyph" />
              <span className="max-w-[220px] truncate">{t.label}</span>
            </ButtonBase>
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
          <Button variant="ghost" iconLeft="panel-right" onClick={onCloseSplit}>Close split</Button>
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
