import { useMemo, useState } from 'react'
import {Button, Input, LabeledControlSection, Rail, TreeRow } from '@kolkrabbi/kol-component'
import { writerHost } from './host.js'

export { menuItems, barMenus, ToolRow, CommandPalette } from './ToolRow.jsx'

const noHook = () => null
export function RailLibrary({ current, onContext, header, onNew }) {
  const { router, library } = writerHost()
  const navigate = router.useNavigate()
  const live = (library.useLibrary ?? noHook)()
  const SHELVES = library.shelves()
  const pathOf = (d) => `/edit/${d.collection}/${d.id}`
  const [q, setQ] = useState('')
  const [finding, setFinding] = useState(false)
  const closeFind = () => { setFinding(false); setQ('') }
  const docs = useMemo(() => {
    const n = q.trim().toLowerCase()
    return library.docs().filter((d) => !d.hidden && (!n || d.title.toLowerCase().includes(n)))
  }, [q, live])
  const action = (icon, label, onClick, pressed) => <Button size="sm" iconOnly={icon} aria-label={label} pressed={pressed} onClick={onClick} className="size-4!" />
  const shelves = SHELVES.map((s) => [s, docs.filter((d) => d.shelf === s.id)]).filter(([, list], i) => list.length || (i === 0 && !SHELVES.some((x) => docs.some((d) => d.shelf === x.id))))
  return (
    <Rail mode="docked" side="left" aria-label="Library" header={header}>
      {finding && (
        <div className="px-4 pt-1 pb-2">
          <Input size="md" text iconLeft="search" autoFocus aria-label="Filter the library" placeholder="Filter" value={q} onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); closeFind() } }} className="w-full" />
        </div>
      )}
      {shelves.map(([s, list], i) => (
        <LabeledControlSection variant="editor" key={s.id} label={s.label} end={i === 0 && <>{action('search', 'Filter', () => (finding ? closeFind() : setFinding(true)), finding)}{onNew && action('plus', 'New document', onNew)}</>}>
          {list.length > 0 && (
            <nav className="-mx-1.5 flex flex-col">
              {list.map((d) => {
                const path = pathOf(d)
                return <TreeRow list key={d.key} size="sm" label={d.title} aria-current={path === current ? 'page' : undefined} onClick={() => navigate(path)} onContextMenu={(e) => onContext?.(e, path, d.title)} />
              })}
            </nav>
          )}
        </LabeledControlSection>
      ))}
    </Rail>
  )
}
