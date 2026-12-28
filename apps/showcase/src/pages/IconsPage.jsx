import { useCallback, useContext, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Button, ButtonBase, Input, KeylineGuide, Rail, SpecList, Switch, Tag, copyText, useMediaQuery, useSearch } from '@kolkrabbi/kol-component'
import SearchPopover from '@kolkrabbi/kol-component/organisms/SearchPopover'
import { useTheme } from '@kolkrabbi/kol-framework'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { CatalogSearch, RightRail, ShellTocContext } from '@kolkrabbi/kol-shell'
import { SkillCard } from '../Shell.jsx'
import { ICONS, ICONS_ALL, ICON_SEARCH, words } from '../icons.js'

const COPIED = 'kol-icons-copied'
const readCopied = () => { try { return JSON.parse(localStorage.getItem(COPIED)) ?? [] } catch { return [] } }

/** The drawn icon's code at its own size. */
const svgOf = (box) => {
  const svg = box.querySelector('svg').cloneNode(true)
  const { width, height } = svg.viewBox.baseVal
  svg.setAttribute('width', width)
  svg.setAttribute('height', height)
  return svg.outerHTML
}

/** The pressed icon: its drawing, what it is, and its copies. */
function IconDetail({ icon, onCopied }) {
  const drawing = useRef(null)
  const copy = (text) => copyText(text).then(() => onCopied(icon.id))
  return (
    <div className="flex flex-col gap-3" data-icon-detail={icon.id}>
      <div ref={drawing} className="flex justify-center rounded-[var(--kol-radius-8)] bg-[var(--kol-ui-field)] py-10"><IconLoader name={icon.id} size={96} /></div>
      <h2 className="kol-ui-title break-words">{icon.id}</h2>
      <div className="flex flex-col gap-2">
        <Button variant="primary" size="sm" iconLeft="copy" confirmIcon="check" onClick={() => copy(icon.id)}>Copy name</Button>
        <Button variant="outline" size="sm" iconLeft="copy" confirmIcon="check" onClick={() => copy(svgOf(drawing.current))}>Copy SVG</Button>
        <Button variant="outline" size="sm" iconLeft="copy" confirmIcon="check" onClick={() => copy("import { IconLoader } from '@kolkrabbi/kol-icons'")}>Copy import</Button>
      </div>
      <SpecList className="py-0!" items={[
        { label: 'Group', value: words(icon.group) },
        { label: 'Cut', value: words(icon.cut) },
        { label: 'Aliases', value: icon.aliases.join(', ') },
      ].filter((row) => row.value)} />
      <div className="flex flex-wrap gap-1.5">{icon.tag.map((tag) => <Tag key={tag} variant="tertiary" hash={false}>{tag}</Tag>)}</div>
    </div>
  )
}

/** Every icon, found by the search KOL ships. The address holds the search and, after the #, the pressed icon. */
export default function IconsPage() {
  const navigate = useNavigate()
  const { search, hash } = useLocation()
  const icon = useMemo(() => ICONS.find((i) => `#${i.id}` === hash), [hash])
  const [shut, setShut] = useState(false)
  const [keylines, setKeylines] = useState(false)
  const { isDark } = useTheme()
  const narrow = useMediaQuery('(max-width: 1279px)')
  const setRail = useContext(ShellTocContext)
  const [copied, setCopied] = useState(readCopied)
  const [panel, setPanel] = useState(false)
  const field = useRef(null)
  const over = useMemo(() => ({
    getBoundingClientRect: () => { const r = field.current.getBoundingClientRect(); return new DOMRect(r.left - 8, r.top - 8, r.width, r.height) },
    contains: (n) => !!field.current?.contains(n),
  }), [])
  const press = (id) => { setShut(false); navigate({ search, hash: id }, { replace: true }) }
  const find = useSearch(ICON_SEARCH, {
    live: true,
    recent: useMemo(() => copied.flatMap((id) => ICONS.find((i) => i.id === id) ?? []), [copied]),
    address: { read: () => search.slice(1), write: (text, { replace }) => navigate({ search: text ? `?${text}` : '', hash }, { replace }) },
    row: (item) => ({ name: item.id, tile: { name: item.id }, folder: words(item.group), edited: words(item.cut), onOpen: () => press(item.id) }),
  })
  const { query, onQueryChange, onQueryClear, recent } = find.field
  const onCopied = useCallback((id) => setCopied((was) => {
    const next = [id, ...was.filter((c) => c !== id)].slice(0, 5)
    try { localStorage.setItem(COPIED, JSON.stringify(next)) } catch {   }
    return next
  }), [])
  useLayoutEffect(() => {
    setRail?.(
      <RightRail title="Icon" links={false} footer={!icon && <SkillCard />}>
        {icon ? <IconDetail key={icon.id} icon={icon} onCopied={onCopied} /> : <p className="kol-ui-body text-meta">Press an icon to see it here.</p>}
      </RightRail>
    )
    return () => setRail?.(null)
  }, [setRail, icon, onCopied])

  const { results } = find
  const all = !results.query && !results.filters.some((f) => f.on)
  const items = all ? ICONS_ALL : results.items
  return (
    <div className="mx-auto flex w-full max-w-[640px] flex-col gap-10">
      <header className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="kol-doc-heading">Icons</h1>
          <Switch label="Keylines" checked={keylines} onChange={setKeylines} />
        </div>
        <p className="kol-doc-lede">Every icon in the set. Press one to copy it.</p>
      </header>
      <div ref={field} className="max-w-[calc(var(--kol-search-popover-w)-16px)]" onFocus={() => setPanel(true)}>
        <Input type="search" size="md" width="100%" placeholder="Search" aria-label="Search icons" value={query} onChange={(e) => onQueryChange(e.target.value)} onClear={onQueryClear} />
      </div>
      <SearchPopover anchor={over} open={panel} onClose={() => setPanel(false)} query={query} onQueryChange={onQueryChange} onClear={onQueryClear} {...recent} />
      <CatalogSearch flow {...results} items={items} tabs={results.tabs.map((t) => ({ ...t, count: items.length }))} filters={results.filters.filter((f) => f.on && f.id !== 'group')} listing={(shown) => (
        <ul className="m-0 grid grid-cols-[repeat(auto-fill,minmax(112px,1fr))] gap-2">
          {shown.map((i) => (
            <li key={i.id}>
              <ButtonBase aria-pressed={i === icon} className={`flex w-full flex-col items-center gap-3 rounded-[var(--kol-radius-8)] px-2 pt-5 pb-3 ${i === icon ? 'bg-[var(--kol-ui-field)]' : ''}`} onClick={() => press(i.id)} data-icon={i.id}>
                <span className="relative flex">
                  {keylines && <KeylineGuide light={!isDark} />}
                  <IconLoader name={i.id} size={keylines ? 96 : 24} className="relative" />
                </span>
                <span className="kol-ui-help w-full truncate text-center text-oq-64">{i.id}</span>
              </ButtonBase>
            </li>
          ))}
        </ul>
      )} />
      {narrow && (
        <Rail role="patch" open={!!icon && !shut} onClose={() => setShut(true)}>
          {icon && <IconDetail icon={icon} onCopied={onCopied} />}
        </Rail>
      )}
    </div>
  )
}
