import { useEffect, useRef } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import Input from '../atoms/Input.jsx'
import ButtonGroup from '../molecules/ButtonGroup.jsx'
import NavRow from '../molecules/NavRow.jsx'
import GlyphCell, { GlyphArt, LABELS, labelFill } from '../atoms/GlyphCell.jsx'
import { RailResizeSplit } from '../utilities/RailResize.jsx'

export const FILTERS = [['Drawn', (g) => g.ink], ['Empty', (g) => !g.ink], ['Stroke', (g) => g.kind === 'stroke'], ['Outline', (g) => g.kind === 'outline']]
const TEST = {
  all: () => true,
  category: (v) => (g) => g.category === v,
  script: (v) => (g) => g.script === v,
  filter: (v) => FILTERS.find(([n]) => n === v)?.[1] ?? (() => true),
}
export function narrow(list, pick, search = '') {
  const t = pick?.kind && pick.kind !== 'all' ? TEST[pick.kind](pick.value) : TEST.all
  const q = search.trim().toLowerCase()
  return list.filter((g) => t(g) && (!q || g.name.toLowerCase().includes(q) || g.char === search.trim()))
}
export const pickTitle = (pick) => (pick?.kind && pick.kind !== 'all' ? pick.value : 'All')
const groupsOf = (list, key, order) => {
  const vs = [...new Set(list.map((g) => g[key]).filter((v) => v != null))]
  if (key === 'category') vs.sort((a, b) => order.indexOf(a) - order.indexOf(b))
  return vs.map((v) => [v, list.filter((g) => g[key] === v).length])
}
const ICONS = {
  'all:': 'grid', 'category:Letter': 'letter-a', 'category:Figures': 'hash', 'category:Separator': 'letter-spacing', 'category:Punctuation': 'quote',
  'category:Symbol': 'asterisk', 'category:Mark': 'wave-sine', 'category:Other': 'more-horizontal', 'filter:Drawn': 'pen-tool', 'filter:Empty': 'dashed-circle', 'filter:Stroke': 'pen-nib', 'filter:Outline': 'bezier',
}
const iconOf = (p) => ICONS[`${p.kind}:${p.value ?? ''}`] ?? (p.kind === 'script' ? 'globe' : undefined)

const searchField = (value, onChange, rest = {}) => (
  <Input size="sm" iconLeft="search" placeholder="Search" aria-label="Search glyphs" value={value}
    onChange={(e) => onChange(e.target.value)} className="w-full" {...rest} />
)

export function EditBar({ list, tiles, params, pick, search, onSearch, view, onView, live, onPress }) {
  const shown = narrow(list, pick, search)
  const box = useRef(null)
  useEffect(() => { box.current?.querySelector('[data-glyph-cell][data-selected], [data-glyph-cell][aria-current]')?.scrollIntoView({ block: 'nearest' }) }, [live, view])
  return (
    <div className="flex h-full min-h-0 flex-col" data-left-bar="edit">
      <div className="flex shrink-0 justify-center pt-2" data-bar-part="choice">
        <ButtonGroup layout="joined" variant="track" ariaLabel="What the bar shows" value={view} onChange={onView}
          options={[{ value: 'grid', label: <IconLoader name="grid" size={16} />, ariaLabel: 'Grid' }, { value: 'list', label: <IconLoader name="rows" size={16} />, ariaLabel: 'List' }]} />
      </div>
      <div className="shrink-0 px-2 pt-2 pb-1 font-sans text-[12px] leading-4 font-[450] text-surface-on-primary" data-bar-part="title">{pickTitle(pick)}</div>
      <div ref={box} className="min-h-0 flex-1 overflow-y-auto px-2 pb-2" data-bar-part="glyphs">
        {view === 'list'
          ? shown.map((g) => (
            <NavRow key={g.char} size="xs" label={g.name} selected={g.char === live} onClick={() => onPress(g.char)} data-glyph-cell={g.char}
              data-selected={g.char === live || undefined} className={g.char === live ? 'bg-(--kol-fg-24)! text-surface-on-primary!' : ''}
              trailing={<span className="mr-2 flex h-4 w-4 items-center justify-center">{tiles[g.char]?.d ? <GlyphArt d={tiles[g.char].d} advance={tiles[g.char].advance} params={params} cap={9} /> : null}</span>} />
          ))
          : (
            <div className="grid grid-cols-4" data-glyph-grid>
              {shown.map((g) => <GlyphCell key={g.char} tile={tiles[g.char]} params={params} cap={29} name={9} selected={g.char === live} onClick={() => onPress(g.char)} className="h-[63px]" />)}
            </div>
          )}
      </div>
      <div className="shrink-0 px-2 pt-1 pb-2" data-bar-part="search">{searchField(search, onSearch, { 'data-glyph-search': true })}</div>
    </div>
  )
}

const Title = ({ children }) => <div className="px-4 pt-4 pb-1 font-sans text-[11px] leading-4 font-[450] text-(--kol-oq-48)" data-bar-group-title>{children}</div>

const num = (label, value, set, rest = {}) => (
  <Input size="sm" type="number" aria-label={label} prefix={label === 'Left side-bearing' ? 'L' : label === 'Right side-bearing' ? 'R' : 'W'} value={Math.round(value)}
    onChange={(e) => { const v = Number(e.target.value); if (e.target.value !== '' && Number.isFinite(v)) set(v) }} className="min-w-0 flex-1" {...rest} />
)
function GlyphFoot({ glyph, nums, label, onLabel }) {
  if (!glyph) return <div className="px-4 py-4 font-sans text-[11px] text-(--kol-oq-48)">No glyph selected</div>
  return (
    <div className="flex flex-col gap-2 px-2 py-2 font-sans text-[11px]" data-glyph-foot={glyph.char}>
      <div className="truncate text-center text-[12px] leading-6 font-[450] text-surface-on-primary" data-foot="name">{glyph.name}</div>
      {nums && <div className="flex gap-2">{num('Left side-bearing', nums.lsb, nums.setLsb, { 'data-foot': 'lsb' })}{num('Right side-bearing', nums.rsb, nums.setRsb, { 'data-foot': 'rsb' })}</div>}
      {nums && <div className="flex justify-center px-6">{num('Width', nums.width, nums.setWidth, { 'data-foot': 'width' })}</div>}
      <div className="flex h-6 items-center gap-2 px-2 text-surface-on-primary" data-foot="unicode"><span className="text-(--kol-oq-48)">Unicode</span>{glyph.unicode.toString(16).toUpperCase().padStart(4, '0')}</div>
      <div className="flex" data-foot="labels">
        <ButtonGroup layout="joined" variant="track" ariaLabel="Colour label" className="w-full [&_.kol-tabs-tab]:px-0" value={label ?? 'none'} onChange={(v) => onLabel(v === 'none' ? null : v)}
          options={[{ value: 'none', label: <IconLoader name="x" size={12} />, ariaLabel: 'No label' },
            ...LABELS.map((k) => ({ value: k, ariaLabel: k.replace('-', ' '), label: <span data-label-pick={k} className="block size-[11px] rounded-full" style={{ backgroundColor: labelFill(k) }} /> }))]} />
      </div>
    </div>
  )
}

export function FontBar({ list, pick, onPick, search, onSearch, glyph, nums, label, onLabel, categories = [], splitToken = 'kol-type-filters' }) {
  const row = (p, name, count, extra = {}) => {
    const on = (pick?.kind ?? 'all') === p.kind && (p.kind === 'all' || pick.value === p.value)
    return <NavRow key={`${p.kind}:${p.value ?? ''}`} size="xs" icon={iconOf(p)} label={name} count={count} selected={on} onClick={() => onPick(p)} data-bar-row={`${p.kind}:${p.value ?? 'all'}`}
      className={iconOf(p) ? '' : 'pl-8!'}
      {...extra} />
  }
  return (
    <RailResizeSplit token={splitToken}>
      <div data-left-bar="font">
        <div className="px-2 pt-2" data-bar-part="search">{searchField(search, onSearch, { 'data-glyph-search': true })}</div>
        <nav className="flex flex-col px-2 pt-1" aria-label="Glyph sets" data-bar-part="all">{row({ kind: 'all' }, 'All', list.length)}</nav>
        {[['Categories', 'category'], ['Languages', 'script']].map(([title, key]) => (
          <div key={key} data-bar-part={title}>
            <Title>{title}</Title>
            <nav className="flex flex-col px-2" aria-label={title}>{groupsOf(list, key, categories).map(([v, n]) => row({ kind: key, value: v }, v, n))}</nav>
          </div>
        ))}
        <div data-bar-part="Filters">
          <Title>Filters</Title>
          <nav className="flex flex-col px-2 pb-2" aria-label="Filters">{FILTERS.map(([v, t]) => row({ kind: 'filter', value: v }, v, list.filter(t).length))}</nav>
        </div>
      </div>
      <div data-bar-part="glyph">
        <GlyphFoot glyph={glyph} nums={nums} label={label} onLabel={onLabel} />
      </div>
    </RailResizeSplit>
  )
}
