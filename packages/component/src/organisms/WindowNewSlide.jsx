/* WindowNewSlide — a deck's New slide window (Figma Slides' templates window), lifted from kol-fxr (src/deck/WindowNewSlide.jsx,
   plan-2026-12-08-ds-owns-the-ui 3.2). It stands beside the slides rail at the stage's height, 408 wide, 12 in from the
   stage's edges: a search field over a line, then the groups, each a title over a two column grid of thumbnails with
   the name under each: Recents (the first group carries "Save as a set"), Basic and his own sets. A press on a set shows
   its slides; a press on a slide calls `onPick(set, slide)`. Escape or a press outside closes.
   `sets` is the deck's set store: `BASIC` (a list), `recentIds()`, `userSets()`, `findSet(id)`; a set is
   `{ id, name, slides: [{ name, doc }] }`. `renderThumb(doc)` draws a slide's picture. */
import { useEffect, useRef, useState } from 'react'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'

/* one option: the thumbnail (16:9, a 1 line round it, radius 4) and its name 8 under it */
function Tile({ thumb, name, onClick, ...rest }) {
  return (
    <button type="button" onClick={onClick} className="flex min-w-0 flex-col gap-2 rounded-[var(--kol-radius-4)] text-left outline-none focus-visible:outline-solid focus-visible:outline-1" {...rest}>
      <span className="block w-full overflow-hidden rounded-[var(--kol-radius-4)] border border-(--kol-oq-16)" data-option-thumb>{thumb}</span>
      <span className="truncate text-[11px] leading-4 text-surface-on-primary">{name}</span>
    </button>
  )
}

function Group({ title, end, children }) {
  return (
    <section className="flex flex-col gap-[15px]" data-set-group={title}>
      <header className="flex h-6 items-center justify-between px-4"><h3 className="text-[11px] leading-4 font-(--kol-ui-label-weight) text-surface-on-primary">{title}</h3>{end}</header>
      <div className="grid grid-cols-2 gap-x-[14px] gap-y-3.5 px-[15px]">{children}</div>
    </section>
  )
}

export default function WindowNewSlide({ sets, renderThumb, onPick, onSaveSet, onClose }) {
  const box = useRef(null)
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(null)
  const [, bump] = useState(0)
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); onClose() } }
    const onDown = (e) => { if (!box.current?.contains(e.target) && !e.target.closest?.('[data-new-slide]')) onClose() }
    window.addEventListener('keydown', onKey, true)
    window.addEventListener('pointerdown', onDown, true)
    return () => { window.removeEventListener('keydown', onKey, true); window.removeEventListener('pointerdown', onDown, true) }
  }, [onClose])
  const hit = (name) => name.toLowerCase().includes(q.trim().toLowerCase())
  const setTile = (s) => hit(s.name) && <Tile key={s.id} thumb={renderThumb(s.slides[0].doc)} name={s.name} onClick={() => { setOpen(s.id); setQ('') }} data-set={s.id} />
  const set = open && sets.findSet(open)
  const mine = sets.userSets()
  const recents = sets.recentIds().map(sets.findSet).filter(Boolean)
  const saveSet = <Button tone="outline" onClick={async () => { await onSaveSet(); bump((n) => n + 1) }} data-save-set>Save as a set</Button>

  /* the window's corner 4 */
  return (
    <div ref={box} role="dialog" aria-label="New slide" className="kol-overlay-surface absolute top-3 bottom-3 left-3 z-30 flex w-[408px] flex-col overflow-hidden rounded-[var(--kol-radius-4)] bg-surface-secondary" data-window="new-slide">
      <div className="shrink-0 border-b border-(--kol-ui-line) p-2">
        <Input size="md" iconLeft="search" autoFocus placeholder="Search templates" aria-label="Search templates" value={q} onChange={(e) => setQ(e.target.value)} className="w-full" data-search-templates />
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-[19px] overflow-y-auto pt-[13px] pb-4">
        {set ? (
          <Group title={set.name} end={<Button iconOnly="chevron-left" aria-label="All sets" onClick={() => { setOpen(null); setQ('') }} data-sets-back />}>
            {set.slides.map((s, i) => hit(s.name) && <Tile key={i} thumb={renderThumb(s.doc)} name={s.name} onClick={() => onPick(set, s)} data-set-slide={i} />)}
          </Group>
        ) : <>
          {/* Recents only when it has a set in it; "Save as a set" at the first group's right, outlined as Figma's Publish template */}
          {recents.length > 0 && <Group title="Recents" end={saveSet}>{recents.map(setTile)}</Group>}
          <Group title="Basic" end={recents.length ? null : saveSet}>{sets.BASIC.map(setTile)}</Group>
          {mine.length > 0 && <Group title="Your sets">{mine.map(setTile)}</Group>}
        </>}
      </div>
    </div>
  )
}
