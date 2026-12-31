import Input from '../atoms/Input.jsx'
import { useEffect, useRef, useState } from 'react'
import Button from '../atoms/Button.jsx'
import ModalShell from '../molecules/ModalShell.jsx'
import Output from '../molecules/Output.jsx'

function Tile({ thumb, name, onClick, ...rest }) {
  return (
    <button type="button" onClick={onClick} className="flex min-w-0 flex-col gap-2 rounded-[var(--kol-radius-4)] text-left outline-none focus-visible:outline-solid focus-visible:outline-1" {...rest}>
      <Output aspect="auto" ground="none" radius={0} className="w-full overflow-hidden rounded-[var(--kol-radius-4)] border border-(--kol-oq-16)" data-option-thumb>{thumb}</Output>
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
  const saveSet = <Button variant="outline" onClick={async () => { await onSaveSet(); bump((n) => n + 1) }} data-save-set>Save as a set</Button>

  return (
    <ModalShell ref={box} width={408} header={false} aria-label="New slide" className="absolute top-3 bottom-3 left-3 z-30" data-window="new-slide">
      <div className="shrink-0 border-b border-(--kol-ui-line) p-2">
        <Input type="search" autoFocus placeholder="Search templates" aria-label="Search templates" value={q} onChange={(e) => setQ(e.target.value)} className="w-full" data-search-templates />
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-[19px] overflow-y-auto pt-[13px] pb-4">
        {set ? (
          <Group title={set.name} end={<Button iconOnly="chevron-left" aria-label="All sets" onClick={() => { setOpen(null); setQ('') }} data-sets-back />}>
            {set.slides.map((s, i) => hit(s.name) && <Tile key={i} thumb={renderThumb(s.doc)} name={s.name} onClick={() => onPick(set, s)} data-set-slide={i} />)}
          </Group>
        ) : <>
          {recents.length > 0 && <Group title="Recents" end={saveSet}>{recents.map(setTile)}</Group>}
          <Group title="Basic" end={recents.length ? null : saveSet}>{sets.BASIC.map(setTile)}</Group>
          {mine.length > 0 && <Group title="Your sets">{mine.map(setTile)}</Group>}
        </>}
      </div>
    </ModalShell>
  )
}
