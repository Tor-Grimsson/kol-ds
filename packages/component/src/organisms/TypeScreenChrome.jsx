/* TypeScreenChrome — the type lab's screen chrome: what kol-fxr's Type screen draws round its canvas. Lifted from
   kol-fxr src/typelab/TypeScreen.jsx (plan-2026-12-08-ds-owns-the-ui 3.2); the project, the font, glyph and animation
   engines, the keys, the autosave and every window stay in the app and come in as props and slots.
   The frame: EditorShell docked. The left rail (resizable) with the project's name as a ghost split button, the saved
   line and the rail's hide button over `leftBar` (LeftBar's EditBar or FontBar). The right rail (resizable) under the
   app's rail top, which takes the second row this part draws (Design and Animate, the zoom); in it `rightRail` (the
   app's sections), or `tuneRail` in its place while tuning, and `code` beside it. Over the canvas the Glyphs tabs (Font
   first, never closed; drag to reorder). The stage: `fontView` in the Font tab, else the canvas (`children`) under the
   construction's opacity, with the ruler and the bar under it (preview, the size). Animate: the timeline under the
   canvas with `transport` (kol-shell's AppFloatNav) on its top edge at the left. `dock` in the toolbar slot in Design.

   PROPS (the app's wiring):
   project:   projectName; projectMenuOpen, onProjectMenu (the split button's press, both halves); projectMenuRef (the
              menu's anchor); savedAgo (a string, "2 min ago") or null when never saved; saveFailed.
   rails:     left, onLeft(bool); right; leftBar; rightRail; rightTop(row) => the rail's header holding `row`;
              tuning, tuneRail; code (a node, shown beside the right rail when set); railTokens { left, right, code }.
   tabs:      tabs [{ value, label }] (the Font tab first), tab, onTab(value), onCloseTab(value), onNewTab(),
              onMoveTab(id, overId) (overId null: to the front after Font).
   mode:      inFont, inMotion; propTab ('design' | 'animate'), onPropTab.
   zoom:      zoom (1 = 100%), zoomMenu (Dropdown's `menu` render prop: the app's zoom menu), onZoomIn, onZoomOut.
   stage:     children (the canvas, inset under the ruler), stageRef, fontView, stageOverlay (drawn over the stage,
              the tune board); font { z, x, y } the view's transform for the ruler; construction (0 to 100);
              showOnly (Space held or Preview on: the letters alone, filled); previewOn, onPreview.
   motion:    timeline (TimelineDock's props: time, duration, playing, loop, title, tracks, onSeek, onPlay, onLoop,
              onKeyMove, onKeyDelete, onClose), transport (a node).
   dock:      dock (a node, the tool dock).
   switcher:  onFontHome (the switcher's Font home button; lit while inFont).
   hosts:     the app's hosts drawn before the frame (menus, search, windows). */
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
/* the ruler's bars (18, CanvasView's RULER): the view sits inside them */
const RULER = 18
/* the zoom's look in the rail's second row, lit while its menu is open */
const RAIL_ZOOM_LIT = 'font-sans bg-transparent hover:bg-ui-field [&_.kol-dd-caret--kolbox]:text-surface-on-primary aria-expanded:bg-(--kol-ui-selected) aria-expanded:text-(--kol-ui-selected-ink) aria-expanded:[&_.kol-dd-caret--kolbox]:text-(--kol-ui-selected-ink)'
const RAIL_TOKENS = { left: 'kol-kolbox-rail-left', right: 'kol-kolbox-rail-right', code: 'kol-kolbox-rail-code' }

/* THE RULER: KOL's CanvasRuler (both bars) over a view that has measures, in font units: its frame an em (1000 units)
   wide from the letter's origin, its zero on the baseline. `font` { z, x, y } is the view's transform */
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
  /* the right rail's second row: Design and Animate, always (Animate opens the timeline), the zoom at the right */
  const railRow = <>
    <TabsRow variant="track" size="md" tabs={[{ value: 'design', label: 'Design' }, { value: 'animate', label: 'Animate' }]} value={propTab} onChange={onPropTab} className="bg-transparent!" />
    <span className="flex-1" />
    <Dropdown fused={false} tone="grey" ariaLabel="Zoom" value={`${Math.round(zoom * 100)}%`} menu={zoomMenu}
      className={`${RAIL_ZOOM_LIT} shrink-0 pl-1!`} />
  </>
  /* GLYPHS' TABS: the bar 28, the tabs sharing its width, the type 10, no glyph; Font never closed */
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
  /* THE BAR UNDER THE CANVAS: the preview at the left (Space held, kept on), the size as a stepper at the right; both
     24, 8 off the canvas's foot, 12 in (the preview 12 past the ruler) */
  const editBar = !inFont && !inMotion && (
    <>
      <span className="absolute bottom-2 left-[30px] z-20" data-edit-bar="preview">
        <Tooltip label="Preview" shortcut="Space"><Button iconOnly="eye-on" aria-label="Preview" aria-pressed={previewOn} onClick={() => onPreview?.(!previewOn)}
          className={previewOn ? 'bg-(--kol-ui-selected)! text-(--kol-ui-selected-ink)!' : ''} /></Tooltip>
      </span>
      <span className="absolute right-3 bottom-2 z-20 flex h-6 items-center rounded-(--kol-radius-6) bg-surface-secondary" data-edit-bar="size">
        <Button iconOnly="minus" aria-label="Zoom out" onClick={onZoomOut} />
        <span className="min-w-10 text-center font-sans text-[11px] leading-4 text-surface-on-primary" data-zoom-value>{Math.round(zoom * 100)}%</span>
        <Button iconOnly="plus" aria-label="Zoom in" onClick={onZoomIn} />
      </span>
    </>
  )
  /* ANIMATE'S TIMELINE: the dock under the canvas, the transport on its top edge at the left */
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
            {/* the code rail beside the canvas at its right edge; it gives way before the canvas goes under 200 */}
            {code && (
              <div data-code-editor className="flex min-w-0 shrink [&>[data-rail-size]]:min-w-0 [&>[data-rail-size]]:shrink">
                <RailResize token={tokens.code} side="right">{code}</RailResize>
              </div>
            )}
            {/* in the tune mode its rail takes the parameters' place */}
            {tuning && <RailResize token={tokens.right} side="right">{tuneRail}</RailResize>}
            {right && !tuning && (
              <RailResize token={tokens.right} side="right">
                <Rail mode="docked" side="right" aria-label="Parameters" header={rightTop(railRow)}>{rightRail}</Rail>
              </RailResize>
            )}
          </>
        )}
        canvasFooter={motionDock}
        /* the dock holds the toolbar slot in Design; Animate shows the transport and the timeline only */
        toolbar={inMotion || inFont ? null : dock}>
        <div className="flex h-full min-h-0 flex-col">
          {tabBar}
          <div ref={stageRef} className={`relative min-h-0 flex-1 overflow-hidden [&_[data-mark=dimension]_text]:font-sans! ${inMotion ? 'pb-(--kol-kolbox-timeline-h)' : ''}`} data-type-stage={inFont ? 'font' : 'edit'}>
            {inFont && fontView}
            {/* the construction's opacity on every mark but the letters; Space held hides all but the letters and fills
                them (the frame's line too), controls included; the ruler is chrome and stays */}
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
