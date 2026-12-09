/* fxr source: kol-fxr src/writer/EditorChrome.jsx (plan-2026-12-06-folio-home 4.2, carried as it is). Write's one set of
   chrome (plan W16; plan 65 on fxr's parts): the tool row, the library Rail (W17), the command list, and the menus as data.
   fxr's own parts are KOL's here: its Rail KOL's docked `Rail`, its section KOL's `LabeledControlSection` (variant
   `editor`, the look fxr's copy has), its find bar and status bar KOL's `FindBar` and `StatusBar` (FolioWrite draws them).
   fxr hands its menus to its main menu; folio keeps a menu bar (KOL `MenuBar`), so `barMenus` turns them into its
   `{ label, items }`. fxr's `LibraryTree` is `RailLibrary` here: `LibraryTree` is the reader's (FolioDocument), kept as
   it was. Every format (Markdown, Text, Code) renders these same parts; only the writing surface and its toolbar change. */
import { useMemo, useState } from 'react'
import { Button, Input, LabeledControlSection, Rail, TreeRow } from '@kolkrabbi/kol-component'
import { writerHost } from './host.js'

export { menuItems, barMenus, ToolRow, CommandPalette } from './ToolRow.jsx'

/* ── the library rail (W17; plan 65 1.1 on fxr's parts): the Editor's left rail, `Rail` with the file's `header`, the
   Filter field, then the shelves (NavRow sm, 28, their press opens and closes them) with their documents under them
   (TreeRow sm, 28, the open document the tree's chosen row). The host's shelves and documents and its router (host.js:
   folio's shelves, kol-fxr's folders); `useLibrary` keeps the lists live as documents are made, renamed or moved ── */
const noHook = () => null
export function RailLibrary({ current, onContext, header, onNew }) {
  const { router, library } = writerHost()
  const navigate = router.useNavigate()
  const live = (library.useLibrary ?? noHook)()
  const SHELVES = library.shelves()
  const pathOf = (d) => `/edit/${d.collection}/${d.id}`
  const [q, setQ] = useState('')
  /* the filter opens from the first section's head, as the Editor's find does from Pages, and closes empty */
  const [finding, setFinding] = useState(false)
  const closeFind = () => { setFinding(false); setQ('') }
  const docs = useMemo(() => {
    const n = q.trim().toLowerCase()
    return library.docs().filter((d) => !d.hidden && (!n || d.title.toLowerCase().includes(n)))
  }, [q, live])
  /* the section actions are bare 16 glyphs, as LeftRail's are */
  const action = (icon, label, onClick, pressed) => <Button size="sm" iconOnly={icon} aria-label={label} pressed={pressed} onClick={onClick} className="size-4!" />
  const shelves = SHELVES.map((s) => [s, docs.filter((d) => d.shelf === s.id)]).filter(([, list], i) => list.length || (i === 0 && !SHELVES.some((x) => docs.some((d) => d.shelf === x.id))))
  return (
    <Rail mode="docked" side="left" aria-label="Library" header={header}>
      {finding && (
        <div className="px-4 pt-1 pb-2">
          {/* the DS's md field is its search field: it is built to carry its glyph, which is what insets the text */}
          <Input size="md" text iconLeft="search" autoFocus aria-label="Filter the library" placeholder="Filter" value={q} onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); closeFind() } }} className="w-full" />
        </div>
      )}
      {/* a shelf is a section, as Pages and Layers are on the Editor; a document's row has one state, hover (the open
          one is named in the header) */}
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
