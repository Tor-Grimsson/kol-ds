import { useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Breadcrumb, Button, CommandOverlay, ContentCard, HomeRail, Input, useSearch } from '@kolkrabbi/kol-component'
import { CatalogPage, CatalogSearch, useStyle } from '@kolkrabbi/kol-shell'
import { CASES, STATE_NOTE, closed, serverOf } from './data.js'

const BASE = '/app/search'

function Screen({ id, onCase }) {
  const navigate = useNavigate()
  const { search, pathname } = useLocation()
  const [kept, setKept] = useState([])
  const [opened, setOpened] = useState(null)
  const [command, setCommand] = useState(false)
  const [words, setWords] = useState('')
  const model = useMemo(() => CASES[id].model(), [id])
  const load = useMemo(() => (CASES[id].server ? serverOf(CASES[id].server, model) : undefined), [id, model])
  const open = (item) => { if (!closed(item)) setOpened(item.title) }
  const address = { read: () => (pathname === BASE ? search.slice(1) : ''), write: (text, { replace }) => navigate({ pathname: BASE, search: text ? `?${text}` : '', hash: `#${id}` }, { replace }) }
  const shared = {
    address, load, keep: { read: () => kept, write: setKept }, recent: (model.types[0]?.items ?? []).slice(0, 5),
    row: (item, type) => ({ name: item.title, tile: { name: item.icon ?? type?.icon ?? 'file-text' }, folder: item.folder, edited: item.date, note: STATE_NOTE[item.state], disabled: closed(item), onOpen: () => open(item) }),
  }
  const all = useSearch(model, shared)
  const [place, setPlace] = useState(null)
  const scopeId = new URLSearchParams(search).get('scope') ?? place
  const scope = model.scopes.find((s) => s.id === scopeId) ?? null
  const here = useSearch(model, { ...shared, scope: scope?.id ?? 'library' })
  const s = all.mine ? all : here
  const places = [{ id: null, label: 'Recents', icon: 'clock' }, ...model.scopes.map((x) => ({ id: x.id, label: x.label, icon: x.id === 'community' ? 'globe' : 'folder' }))]
  const goPlace = (p) => { setPlace(p); navigate({ pathname: BASE, hash: `#${id}` }) }
  const card = (item) => (
    <div className={closed(item) ? 'opacity-50' : ''} title={item.title}>
      <ContentCard file={{ id: item.id, name: item.title, icon: item.icon }} onOpen={() => open(item)}
        media={<span className="kol-ui-document truncate px-4">{item.title}</span>} meta={<span>{STATE_NOTE[item.state] ?? item.by ?? item.date}</span>} />
    </div>
  )
  const listed = scope?.types?.[0].items ?? (model.types[0]?.items ?? []).filter((i) => !scope || scope.test(i))
  const commands = s.top(words, 5).map((r) => ({ id: r.item.id, label: r.item.title, group: r.type.label, highlights: r.highlights.title, disabled: closed(r.item), disabledHint: STATE_NOTE[r.item.state], run: () => open(r.item) }))
  return (
    <div className="h-dvh overflow-hidden" data-search-case={id}>
      <CatalogPage browser sidebar={
        <HomeRail title="Search" account={null} starred={null} {...all.field}
          items={places.map((p) => ({ id: String(p.id), icon: p.icon, label: p.label, selected: !s.open && (scope?.id ?? null) === p.id, onClick: () => goPlace(p.id) }))}
          groups={[{ id: 'cases', label: 'Cases', items: Object.entries(CASES).map(([k, c]) => ({ id: k, icon: 'layout', label: c.label, selected: k === id, onClick: () => onCase(k) })) }]} />
      }>
        <header className="flex h-[49px] shrink-0 items-center gap-4 px-8 max-md:px-4" data-browser-top-bar>
          <Breadcrumb items={[...(scope ? [scope.label] : []), s.open ? 'Search results' : scope ? 'Files' : 'Recents']} className="min-w-0 flex-1" />
          {opened && <span className="kol-ui-help truncate" role="status" data-search-opened>Opened {opened}</span>}
          <Button size="sm" onClick={() => setCommand(true)}>⌘K</Button>
          {scope && <Input size="md" preset="rail" iconLeft="search" placeholder={`Search ${scope.label}`} aria-label={`Search ${scope.label}`} className="kol-search-field w-72 max-md:w-40" {...here.bar} />}
        </header>
        {s.open
          ? <CatalogSearch {...s.results} card={card} onOpen={open}
              related={scope?.id === 'community' ? [{ id: 'a', label: 'Website templates', icon: 'folder', onClick: () => {} }, { id: 'b', label: 'Software development', icon: 'folder', onClick: () => {} }] : []} relatedLabel="Explore related collections"
              columns={[{ header: 'Name', sortKey: 'title', render: (i) => <span className="truncate" title={i.title}>{i.title}</span> }, { header: 'Last edit', width: 120, sortKey: 'date', phone: false, render: (i) => <span className="truncate text-oq-64">{STATE_NOTE[i.state] ?? i.date}</span> }]} />
          : <div className="min-h-0 flex-1 overflow-y-auto px-[34px] pt-5" data-search-place>{listed.length ? <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-8 pb-8">{listed.slice(0, 24).map((i) => <div key={i.id}>{card(i)}</div>)}</div> : <p className="kol-ui-body pt-3 text-oq-64">No files yet.</p>}</div>}
      </CatalogPage>
      <CommandOverlay open={command} onClose={() => setCommand(false)} query={words} onQueryChange={setWords} placeholder="Search everything"
        results={[...commands, ...s.allRow(words)]} onSelect={(r) => r.run?.()} />
    </div>
  )
}

export default function SearchCases() {
  useStyle('kolbox')
  const { hash } = useLocation()
  const navigate = useNavigate()
  const id = CASES[hash.slice(1)] ? hash.slice(1) : 'usual'
  return <Screen key={id} id={id} onCase={(k) => navigate({ pathname: BASE, hash: `#${k}` })} />
}
