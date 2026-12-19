import { useRef } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import Button from '../atoms/Button.jsx'
import ButtonSplit from '../molecules/ButtonSplit.jsx'
import Dropdown from '../molecules/Dropdown.jsx'
import RailHeader from '../molecules/RailHeader.jsx'
import TabsDocument from '../molecules/TabsDocument.jsx'
import TabsRow from '../molecules/TabsRow.jsx'
import { Tooltip } from '../utilities/Popover.jsx'
import EditorShell from '../utilities/EditorShell.jsx'
import RailResize from '../utilities/RailResize.jsx'
import { CanvasRuler } from './Canvas.jsx'
import Rail from './Rail.jsx'
import { SwitcherTools } from './RailSwitcher.jsx'
import TimelineDock from './TimelineDock.jsx'

export const FONT_TAB = 'font'
const RULER = 18
const RAIL_ZOOM_LIT = 'font-sans bg-transparent hover:bg-ui-field [&_.kol-dd-caret--kolbox]:text-surface-on-primary aria-expanded:bg-(--kol-ui-selected) aria-expanded:text-(--kol-ui-selected-ink) aria-expanded:[&_.kol-dd-caret--kolbox]:text-(--kol-ui-selected-ink)'
const RAIL_TOKENS = { left: 'kol-kolbox-rail-left', right: 'kol-kolbox-rail-right', code: 'kol-kolbox-rail-code' }

function TypeRuler({ font }) {
  const box = useRef(null)
  return (
    <div ref={box} className="pointer-events-none absolute inset-0 z-10" data-type-ruler>
      {font && <div data-canvas-frame className="absolute" style={{ left: RULER + font.x, top: RULER + font.y, width: 1000 * font.z, height: 0 }} />}
      {font && <CanvasRuler variant="plain" containerRef={box} virtualWidth={1000} view={font} />}
    </div>
  )
}

export default function TypeScreenChrome({
  projectName = '', projectMenuOpen = false, onProjectMenu, projectMenuRef, savedAgo = null, saveFailed = false,
  left = true, onLeft, right = true, leftBar, rightRail, rightTop = (row) => row, tuning = false, tuneRail, code, railTokens = RAIL_TOKENS,
  tabs = [], tab, onTab, onCloseTab, onNewTab, onMoveTab,
  inFont = false, inMotion = false, propTab = 'design', onPropTab,
  zoom = 1, zoomMenu, onZoomIn, onZoomOut,
  children, stageRef, fontView, stageOverlay, font, construction = 100, showOnly = false, previewOn = false, onPreview,
  timeline, transport, dock, onFontHome, hosts,
}) {
  const tokens = { ...RAIL_TOKENS, ...railTokens }
  const header = (
    <RailHeader docked size="sm"
      title={(
        <span ref={projectMenuRef} className="-my-px -ml-1.5 flex min-w-0 max-w-[calc(100%+0.375rem)]">
          <ButtonSplit tone="ghost" menuLabel="Project menu" aria-expanded={projectMenuOpen}
            onClick={onProjectMenu} onMenu={onProjectMenu}
            className={`min-w-0 [&>button]:px-[5px]! [&>button:first-child]:min-w-0 ${projectMenuOpen ? 'is-open' : ''}`}>
            <span className="truncate">{projectName}</span>
          </ButtonSplit>
        </span>
      )}
      subtitle={<span role="status" className="flex items-center gap-1">{saveFailed ? 'Not saved' : savedAgo ? <><IconLoader name="check" size={14} />Saved {savedAgo}</> : 'Not saved yet'}</span>}
      actions={<Tooltip label="Hide the left rail" shortcut="[" triggerClassName="mt-1 mr-2 inline-flex"><Button iconOnly="panel-left" aria-label="Hide the left rail" onClick={() => onLeft?.(false)} iconSize={16} /></Tooltip>} />
  )
  const railRow = <>
    <TabsRow variant="track" size="md" tabs={[{ value: 'design', label: 'Design' }, { value: 'animate', label: 'Animate' }]} value={propTab} onChange={onPropTab} className="bg-transparent!" />
    <span className="flex-1" />
    <Dropdown fused={false} tone="primary" ariaLabel="Zoom" value={`${Math.round(zoom * 100)}%`} menu={zoomMenu}
      className={`${RAIL_ZOOM_LIT} shrink-0 pl-1!`} />
  </>
  const tabDrag = useRef(null)
  const tabBar = (
    <div onDragOver={(e) => tabDrag.current && e.preventDefault()}
      onDrop={(e) => { const id = tabDrag.current; tabDrag.current = null; const at = [...e.currentTarget.querySelectorAll('[role=tab]')].indexOf(e.target.closest?.('[role=presentation]')?.querySelector('[role=tab]')); const over = at > 0 ? tabs[at]?.value : null; if (id) onMoveTab?.(id, over) }}
      data-type-tabs>
      <TabsDocument ariaLabel="Type tabs" value={tab} onChange={onTab}
        tabs={tabs}
        onClose={(v) => v !== tabs[0]?.value && onCloseTab?.(v)} closeLabel="Close tab" onNew={onNewTab} newLabel="New tab"
        onTabDragStart={(e, t) => { tabDrag.current = t.value; e.dataTransfer.effectAllowed = 'move' }}
        className="h-7! [--kol-doctabs-size:10px] [&_.kol-tabs-document-glyph]:hidden [&>.kol-tabs-document-tab]:flex-1 [&>.kol-tabs-document-tab]:justify-center [&>.kol-tabs-document-tab:first-child_.kol-tabs-document-slot]:invisible" />
    </div>
  )
  const editBar = !inFont && !inMotion && (
    <>
      <span className="absolute bottom-2 left-[30px] z-20 @max-xl:bottom-17" data-edit-bar="preview">
        <Tooltip label="Preview" shortcut="Space"><Button iconOnly="eye-on" aria-label="Preview" aria-pressed={previewOn} onClick={() => onPreview?.(!previewOn)}
          className={previewOn ? 'bg-(--kol-ui-selected)! text-(--kol-ui-selected-ink)!' : ''} /></Tooltip>
      </span>
      <span className="absolute right-3 bottom-2 z-20 flex h-6 @max-xl:bottom-17 items-center rounded-(--kol-radius-6) bg-surface-secondary" data-edit-bar="size">
        <Button iconOnly="minus" aria-label="Zoom out" onClick={onZoomOut} />
        <span className="min-w-10 text-center font-sans text-[11px] leading-4 text-surface-on-primary" data-zoom-value>{Math.round(zoom * 100)}%</span>
        <Button iconOnly="plus" aria-label="Zoom in" onClick={onZoomIn} />
      </span>
    </>
  )
  const motionDock = inMotion && (
    <div className="relative" data-type-timeline>
      <div className="absolute bottom-full left-2 mb-2" data-transport>{transport}</div>
      <TimelineDock layers {...timeline} />
    </div>
  )

  return (
    <div className="h-full overflow-hidden [&_[data-canvas]]:min-w-[200px]" data-type-screen>
      <SwitcherTools items={[{ value: FONT_TAB, icon: 'font', label: 'Font home' }]} value={inFont ? FONT_TAB : null} onSelect={onFontHome} />
      {hosts}
      <EditorShell docked
        left={left && (
          <RailResize token={tokens.left} side="left">
            <Rail mode="docked" side="left" aria-label="Glyphs" header={header}>{leftBar}</Rail>
          </RailResize>
        )}
        right={(code || right || tuning) && (
          <>
            {code && (
              <div data-code-editor className="flex min-w-0 shrink [&>[data-rail-size]]:min-w-0 [&>[data-rail-size]]:shrink">
                <RailResize token={tokens.code} side="right">{code}</RailResize>
              </div>
            )}
            {tuning && <RailResize token={tokens.right} side="right">{tuneRail}</RailResize>}
            {right && !tuning && (
              <RailResize token={tokens.right} side="right">
                <Rail mode="docked" side="right" aria-label="Parameters" header={rightTop(railRow)}>{rightRail}</Rail>
              </RailResize>
            )}
          </>
        )}
        canvasFooter={motionDock}
        toolbar={inMotion || inFont ? null : dock}>
        <div className="flex h-full min-h-0 flex-col">
          {tabBar}
          <div ref={stageRef} className={`@container relative min-h-0 flex-1 overflow-hidden [&_[data-mark=dimension]_text]:font-sans! ${inMotion ? 'pb-(--kol-kolbox-timeline-h)' : ''}`} data-type-stage={inFont ? 'font' : 'edit'}>
            {inFont && fontView}
            {!inFont && (
              <div className={`relative isolate h-full [&_[data-mark]:not([data-mark=form])]:opacity-(--kol-type-construction) ${showOnly ? '[&_svg]:invisible [&_[data-type-ruler]_svg]:visible [&_[data-mark=form]]:visible [&_[data-mark=form]]:fill-(--color-construction-form) [&_[data-mark=form]]:[fill-opacity:1] [&_[data-mark=form]]:stroke-none [&_[data-frame]]:border-transparent' : ''}`}
                style={{ '--kol-type-construction': construction / 100 }} data-space-held={showOnly || undefined}>
                {children}
                <TypeRuler font={font} />
              </div>
            )}
            {editBar}
            {stageOverlay}
          </div>
        </div>
      </EditorShell>
    </div>
  )
}
