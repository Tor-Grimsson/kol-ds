import { useState } from 'react'
import { Button, ButtonSplit, MenuDropdown, EditorShell, MediaTile, Menu, NavRow, Rail, RailHeader, SwitcherTools, TabsRow, Textarea, ToolSplit, Tooltip, Toggle } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import ToolRail from './ToolRail.jsx'

export const DECK_TOOLS = [
  { id: 'select', icon: 'pointer-node', label: 'Select', kbd: 'V' },
  { id: 'rule', icon: 'square', label: 'Shape', kbd: 'R' },
  { id: 'text', icon: 'font', label: 'Text', kbd: 'T' },
  { id: 'image', icon: 'image', label: 'Image' },
]
export const DECK_SWITCHER_TOOLS = [
  { value: 'text', icon: 'font', label: 'Text', shortcut: '⇧T' },
  { value: 'shapes', icon: 'square', label: 'Shapes', shortcut: '⇧R' },
  { value: 'inserts', icon: 'plus-square', label: 'Inserts', shortcut: '⇧I' },
]
const RAIL_ZOOM_LIT = 'font-sans bg-transparent hover:bg-ui-field [&_.kol-dd-field-caret]:text-surface-on-primary aria-expanded:bg-(--kol-ui-selected) aria-expanded:text-(--kol-ui-selected-ink) aria-expanded:[&_.kol-dd-field-caret]:text-(--kol-ui-selected-ink)'
const same = (n) => n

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
  name, onRename, failed = false, savedAgo = null, projectMenuRef, projectMenuOpen = false, onProjectMenu,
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

  const header = (
    <RailHeader docked size="sm"
      title={(
        <span ref={projectMenuRef} className="-my-px -ml-1.5 flex min-w-0 max-w-[calc(100%+0.375rem)]">
          <ButtonSplit variant="ghost" menuLabel="Project menu" aria-expanded={projectMenuOpen}
            onClick={onProjectMenu} onMenu={onProjectMenu} onRename={onRename} renameValue={onRename && name}
            className={`min-w-0 [&>button]:px-[5px]! [&>button:first-child]:min-w-0 ${projectMenuOpen ? 'is-open' : ''}`}>
            <span className="truncate">{name}</span>
          </ButtonSplit>
        </span>
      )}
      subtitle={<span role="status" className="flex items-center gap-1">{failed ? 'Not saved' : savedAgo != null ? <><IconLoader name="check" size={14} />Saved {savedAgo}</> : 'Not saved yet'}</span>}
      actions={<Tooltip label="Grid view" triggerClassName="mt-1 mr-2 inline-flex"><Toggle icon="grid-two-by-two" label="Grid view" pressed={view === 'grid'} onChange={() => onView(view === 'grid' ? 'slide' : 'grid')} iconSize={16} data-head-grid /></Tooltip>} />
  )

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

  const dock = (
    <ToolRail tools={DECK_TOOLS} value={tool} onChange={(id) => { onTool(id); onView('slide') }}
      end={<>
        <ToolSplit icon="rectangle" label="Slide view" lit={view === 'slide'} onClick={() => onView('slide')} data-view="slide" />
        <ToolSplit icon="grid-two-by-two" label="Grid view" lit={view === 'grid'} onClick={() => onView('grid')} data-view="grid" />
      </>} />
  )

  const railRow = <>
    <TabsRow variant="track" size="md" tabs={[{ value: 'design', label: 'Design' }, { value: 'animate', label: 'Animate', disabled: true }]} value="design" className="bg-transparent!" />
    <span className="flex-1" />
    <MenuDropdown fused={false} variant="primary" ariaLabel="Zoom" value={`${Math.round(zoom * 100)}%`} menu={zoomMenu} className={`${RAIL_ZOOM_LIT} shrink-0 pl-1!`} />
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
            {!panel && (
              <div className="mx-4 mt-4 mb-4 flex h-6 overflow-hidden rounded-[var(--kol-radius-4)] border border-(--kol-ui-line)" data-new-slide>
                <Button variant="ghost" iconRight="chevron-down" className="h-full! min-w-0 flex-1 rounded-none! [--kol-btn-ghost-fg:var(--kol-surface-on-primary)]" aria-expanded={newSlideOpen} onClick={onNewSlide}>New slide</Button>
                <span aria-hidden className="w-px shrink-0 bg-(--kol-ui-line)" />
                <Button variant="ghost" iconOnly="plus" aria-label="Add a blank slide" className="h-full! w-6! shrink-0 rounded-none!" onClick={onAddBlank} data-add-slide />
              </div>
            )}
          </>}>
            {panel ? panelContent : slidesList}
          </Rail>,
        )}
        right={right && wrapRight(rightRail(railRow))}>
        <div className="relative flex h-full flex-col bg-(--kol-surface-primary)" data-deck-ground>
          <div ref={stageRef} className="relative min-h-0 flex-1" {...stageProps}>
            {view === 'slide' ? (
              <div className="absolute inset-0 flex overflow-auto p-8" data-deck-stage onPointerDown={(e) => { if (e.target === e.currentTarget) onStageDown?.() }}>
                <div className="m-auto shrink-0">{stage}</div>
              </div>
            ) : (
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
