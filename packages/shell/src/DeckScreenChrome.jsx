/* DeckScreenChrome — a slide deck's screen chrome, lifted from kol-fxr (src/deck/DeckScreen.jsx, plan-2026-12-08-ds-owns-the-ui
   3.2), aimed at Figma Slides, on the editor's frame (EditorShell, docked). The left rail: the deck's name as a split
   button with its menu and the saved line, the grid view toggle; New slide (its window) and a plus (a blank slide); the
   slides as numbered thumbnails under sections that fold, a drag to reorder, a right press for the slide's menu, the slide
   on screen on a backing. The switcher's Text, Shapes and Inserts swap the slides for a panel. The stage: the slide on a
   ground darker than the rails, or every slide as a tile in the grid view; under it the presenter notes, then the dock
   (Select, Shape, Text, Image, then the slide and grid views). The right rail's second row: Design, Animate (dimmed) and
   the zoom. In kol-shell, not kol-component, because the dock is kol-shell's ToolRail.
   The app keeps the engine (the deck, its history, saving, keys) and hands in, all controlled:
     name, failed, savedAgo (null: "Not saved yet"), projectMenuRef, projectMenuOpen, onProjectMenu;
     view ('slide' or 'grid'), onView; left, right; tool, onTool; panel (null or a DECK_SWITCHER_TOOLS value), onPanel,
     panelContent (the panel's body);
     newSlideOpen, onNewSlide, onAddBlank, newSlideWindow (the open window, drawn over the stage);
     slides (the deck's slides, `{ id, doc, section }`), rows (the rail's rows: `{ kind: 'section', id, name, folded, at }`
     or `{ kind: 'slide', id, at }`), active, onGo(i), onFold(id), onRenameSection(at), onMoveSlide(from, to),
     onDuplicateSlide(i), onDeleteSlide(i), onAddSection(i), onRemoveSection(i); renderThumb(doc);
     zoom (1 is 100%), zoomMenu(m) (the zoom field's menu); rightRail(row) (the right rail around the second row);
     stage (the slide's editor), stageRef (the stage's box, measured for the fit), stageProps (its drop handlers),
     onStageDown (a press on the ground);
     notes, onNotes, onNotesFocus, onNotesBlur, notesWidth, notesHeight (113: the grab 4, 13 under it, the block 96),
     notesResize ({ ref, handle }: its drag);
     wrapLeft(rail), wrapRight(rail) (a rail's resize wrapper); children (the screen's windows and menus). */
import { useState } from 'react'
import { Button, ButtonSplit, Dropdown, EditorShell, MediaTile, Menu, NavRow, Rail, RailHeader, SwitcherTools, TabsRow, Textarea, ToolRailSlot, Tooltip } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import ToolRail from './ToolRail.jsx'

/* the dock (Figma Slides' Select, shapes, Text and image; a shape is the deck's rule, a line or a box) */
export const DECK_TOOLS = [
  { id: 'select', icon: 'pointer', label: 'Select', kbd: 'V' },
  { id: 'rule', icon: 'square', label: 'Shape', kbd: 'R' },
  { id: 'text', icon: 'tool-text', label: 'Text', kbd: 'T' },
  { id: 'image', icon: 'image', label: 'Image' },
]
/* the screen's own buttons in the switcher, each opening its panel in the left rail */
export const DECK_SWITCHER_TOOLS = [
  { value: 'text', icon: 'tool-text', label: 'Text', shortcut: '⇧T' },
  { value: 'shapes', icon: 'square', label: 'Shapes', shortcut: '⇧R' },
  { value: 'inserts', icon: 'plus-square', label: 'Inserts', shortcut: '⇧I' },
]
/* the zoom's look in the rail's second row, lit while its menu is open */
const RAIL_ZOOM_LIT = 'font-sans bg-transparent hover:bg-ui-field [&_.kol-dd-field-caret]:text-surface-on-primary aria-expanded:bg-(--kol-ui-selected) aria-expanded:text-(--kol-ui-selected-ink) aria-expanded:[&_.kol-dd-field-caret]:text-(--kol-ui-selected-ink)'
const same = (n) => n

/* PRESENTER NOTES (Figma Slides measured): a dark rounded block under the slide, the slide's width, no line round it, a
   grab bar above it (64 by 4) that drags the height; the notes are the slide's own */
function NotesBlock({ width, height, resize, value, onChange, onFocus, onBlur }) {
  return (
    <div ref={resize?.ref} className="relative mx-auto flex shrink-0 flex-col" style={{ width, height }} data-notes-rail>
      {resize?.handle}
      <span aria-hidden className="h-1 w-16 shrink-0 self-center rounded-full bg-(--kol-oq-32)" data-notes-grab />
      <Textarea aria-label="Presenter notes" placeholder="Add presenter notes..." value={value} data-notes
        className="mt-[13px] min-h-0 w-full flex-1 overflow-hidden border-0! rounded-[var(--kol-radius-8)] bg-(--kol-surface-tertiary) [&_textarea]:h-full [&_textarea]:resize-none! [&_textarea]:border-0 [&_textarea]:bg-transparent [&_textarea]:px-5 [&_textarea]:pt-[18px] [&_textarea]:pb-4 [&_textarea]:font-sans [&_textarea]:text-[13px] [&_textarea]:leading-5"
        onChange={(e) => onChange(e.target.value)} onFocus={onFocus} onBlur={onBlur} />
    </div>
  )
}

export default function DeckScreenChrome({
  name, failed = false, savedAgo = null, projectMenuRef, projectMenuOpen = false, onProjectMenu,
  view = 'slide', onView, left = true, right = true, tool = 'select', onTool,
  panel = null, onPanel, panelContent,
  newSlideOpen = false, onNewSlide, onAddBlank, newSlideWindow,
  slides = [], rows = [], active = 0, onGo, onFold, onRenameSection, onMoveSlide, onDuplicateSlide, onDeleteSlide, onAddSection, onRemoveSection, renderThumb,
  zoom = 1, zoomMenu, rightRail = same,
  stage, stageRef, stageProps, onStageDown,
  notes = '', onNotes, onNotesFocus, onNotesBlur, notesWidth, notesHeight = 113, notesResize,
  wrapLeft = same, wrapRight = same, children,
}) {
  const [drag, setDrag] = useState(null)
  const [ctx, setCtx] = useState(null)

  /* THE LEFT RAIL'S HEAD: the project split button and the saved line; the grid view toggle at the head's end, as Figma
     Slides' (the rail hides with [ and View, Left rail) */
  const header = (
    <RailHeader docked size="sm"
      title={(
        <span ref={projectMenuRef} className="-my-px -ml-1.5 flex min-w-0 max-w-[calc(100%+0.375rem)]">
          <ButtonSplit tone="ghost" menuLabel="Project menu" aria-expanded={projectMenuOpen}
            onClick={onProjectMenu} onMenu={onProjectMenu}
            className={`min-w-0 [&>button]:px-[5px]! [&>button:first-child]:min-w-0 ${projectMenuOpen ? 'is-open' : ''}`}>
            <span className="truncate">{name}</span>
          </ButtonSplit>
        </span>
      )}
      subtitle={<span role="status" className="flex items-center gap-1">{failed ? 'Not saved' : savedAgo != null ? <><IconLoader name="check" size={14} />Saved {savedAgo}</> : 'Not saved yet'}</span>}
      actions={<Tooltip label="Grid view" triggerClassName="mt-1 mr-2 inline-flex"><Button iconOnly="grid-two-by-two" aria-label="Grid view" pressed={view === 'grid'} onClick={() => onView(view === 'grid' ? 'slide' : 'grid')} iconSize={16} data-head-grid /></Tooltip>} />
  )

  /* THE SLIDES (Figma Slides measured): a section's head (a press folds it, a double press renames it), then its
     slides, each a row 8 in from the rail's edges: the number in a 28 column at the thumbnail's left (the UI sans at 13),
     the thumbnail, the row 8 round it; the slide on screen sits on a grey rounded backing (8) */
  const slidesList = (
    <div className="flex flex-col px-2 pb-4" data-slides>
      {rows.map((r) => (r.kind === 'section'
        ? <NavRow key={`sec-${r.id}`} size="xs" icon={r.folded ? 'chevron-right' : 'chevron-down'} label={r.name} aria-expanded={!r.folded}
            onClick={() => onFold(r.id)} onDoubleClick={() => onRenameSection(r.at)} data-section={r.name} />
        : (
          <div key={r.id} className={`flex items-start rounded-[var(--kol-radius-8)] py-2 pr-2 ${r.at === active ? 'bg-(--kol-oq-40)' : ''} ${drag === r.at ? 'opacity-40' : ''}`} data-slide-row={r.at}
            draggable onDragStart={(e) => { e.dataTransfer.effectAllowed = 'move'; setDrag(r.at) }} onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => { e.preventDefault(); if (drag != null) onMoveSlide(drag, r.at); setDrag(null) }} onDragEnd={() => setDrag(null)}>
            <span className={`w-7 shrink-0 text-center text-[13px] leading-4 font-normal tabular-nums ${r.at === active ? 'text-surface-on-primary' : 'text-(--kol-oq-72)'}`} data-slide-number>{r.at + 1}</span>
            <MediaTile variant="pick" aspect="16/9" aria-label={`Slide ${r.at + 1}`} aria-current={r.at === active || undefined} onClick={() => onGo(r.at)}
              onContextMenu={(e) => { e.preventDefault(); setCtx({ i: r.at, x: e.clientX, y: e.clientY }) }}
              className="min-w-0 flex-1 p-0!" data-slide-thumb={r.at} preview={renderThumb(slides[r.at].doc)} />
          </div>
        )))}
    </div>
  )
  const ctxRows = ctx ? [[
    { label: 'Duplicate slide', run: () => onDuplicateSlide(ctx.i) },
    { label: 'Delete slide', run: () => onDeleteSlide(ctx.i), disabled: slides.length < 2 },
  ], [slides[ctx.i]?.section != null
    ? { label: 'Remove section', run: () => onRemoveSection(ctx.i) }
    : { label: 'Add section', run: () => onAddSection(ctx.i) }]] : []
  const ctxAnchor = ctx && { getBoundingClientRect: () => ({ left: ctx.x, right: ctx.x, top: ctx.y, bottom: ctx.y, width: 0, height: 0 }), contains: () => false }

  /* THE DOCK: the editor's ToolRail, the views in its end group */
  const dock = (
    <ToolRail variant="dock" tools={DECK_TOOLS} value={tool} onChange={(id) => { onTool(id); onView('slide') }}
      end={<>
        <ToolRailSlot icon="rectangle" label="Slide view" lit={view === 'slide'} onClick={() => onView('slide')} data-view="slide" />
        <ToolRailSlot icon="grid-two-by-two" label="Grid view" lit={view === 'grid'} onClick={() => onView('grid')} data-view="grid" />
      </>} />
  )

  /* the right rail's second row: Design, Animate dimmed, the zoom */
  const railRow = <>
    <TabsRow variant="track" size="md" tabs={[{ value: 'design', label: 'Design' }, { value: 'animate', label: 'Animate', disabled: true }]} value="design" className="bg-transparent!" />
    <span className="flex-1" />
    <Dropdown fused={false} tone="grey" ariaLabel="Zoom" value={`${Math.round(zoom * 100)}%`} menu={zoomMenu} className={`${RAIL_ZOOM_LIT} shrink-0 pl-1!`} />
  </>

  return (
    <div className="h-full overflow-hidden" data-deck-screen>
      {children}
      <SwitcherTools items={DECK_SWITCHER_TOOLS} value={panel} onSelect={(r) => onPanel(panel === r.value ? null : r.value)} />
      <Menu aria-label="Slide" anchor={ctxAnchor} open={!!ctx} onClose={() => setCtx(null)} onSelect={(row) => row.run?.()} groups={ctxRows} />
      <EditorShell docked
        left={left && wrapLeft(
          <Rail mode="docked" side="left" aria-label="Slides" header={<>
            {header}
            {/* NEW SLIDE (Figma Slides measured): one outlined control the rail's width less 16 a side, 24 high, 16 under
                the head; New slide opens its window, the plus at its end adds a blank slide. Two KOL Buttons in one 1 line */}
            {!panel && (
              <div className="mx-4 mt-4 mb-4 flex h-6 overflow-hidden rounded-[var(--kol-radius-5)] border border-(--kol-ui-line)" data-new-slide>
                <Button tone="ghost" iconRight="chevron-down" className="h-full! min-w-0 flex-1 rounded-none! [--kol-btn-ghost-fg:var(--kol-surface-on-primary)]" aria-expanded={newSlideOpen} onClick={onNewSlide}>New slide</Button>
                <span aria-hidden className="w-px shrink-0 bg-(--kol-ui-line)" />
                <Button tone="ghost" iconOnly="plus" aria-label="Add a blank slide" className="h-full! w-6! shrink-0 rounded-none!" onClick={onAddBlank} data-add-slide />
              </div>
            )}
          </>}>
            {panel ? panelContent : slidesList}
          </Rail>,
        )}
        right={right && wrapRight(rightRail(railRow))}>
        {/* THE STAGE: a ground darker than the rails; the slide fitted 32 in; under it the notes at the slide's width,
            then the dock at the bottom centre, 12 over the notes and 12 off the bottom. New slide's window stands over its left */}
        <div className="relative flex h-full flex-col bg-(--kol-surface-primary)" data-deck-ground>
          <div ref={stageRef} className="relative min-h-0 flex-1" {...stageProps}>
            {view === 'slide' ? (
              <div className="absolute inset-0 flex overflow-auto p-8" data-deck-stage onPointerDown={(e) => { if (e.target === e.currentTarget) onStageDown?.() }}>
                <div className="m-auto shrink-0">{stage}</div>
              </div>
            ) : (
              /* THE GRID VIEW: every slide as a tile, a press opens it */
              <div className="absolute inset-0 overflow-auto p-8" data-deck-grid>
                <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-6">
                  {slides.map((s, i) => (
                    <MediaTile variant="pick" key={s.id} aspect="16/9" aria-label={`Slide ${i + 1}`} selected={i === active} onClick={() => { onGo(i); onView('slide') }} data-grid-tile={i}
                      preview={renderThumb(s.doc)} name={i + 1} />
                  ))}
                </div>
              </div>
            )}
          </div>
          <NotesBlock width={notesWidth} height={notesHeight} resize={notesResize} value={notes} onChange={onNotes} onFocus={onNotesFocus} onBlur={onNotesBlur} />
          <div className="flex shrink-0 justify-center py-3" data-toolbar>{dock}</div>
          {newSlideOpen && newSlideWindow}
        </div>
      </EditorShell>
    </div>
  )
}
