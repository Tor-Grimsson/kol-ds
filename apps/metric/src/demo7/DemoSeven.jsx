import { useEffect, useMemo, useState } from 'react'
import { Button, ButtonBase, Checkbox, CommandOverlay, MenuDropdown, IconFrame, Input, LabeledControl, DatePicker, Menu, MenuFilter, MenuTrigger, SettingsMulti, SettingsPanel, SettingsSections, ShortcutsOverlay, Tooltip, useMobile } from '@kolkrabbi/kol-component'
import { ModalDialog } from '@kolkrabbi/kol-component'
import { IconIdentity } from '@kolkrabbi/kol-identity'
import MetricStats, { seriesFor, tilesOf, METRICS } from './TopStats.jsx'
import { SourcesCard, PagesCard, LocationsCard, DevicesCard } from './Cards.jsx'
import BehavioursCard from './Behaviours.jsx'
import { Nine, Ten, Eleven } from './nine.js'
import { CodeSection11, DeploysSection11, StorageSection11, WeekdayGrid11 } from './Sections11.jsx'
import { HubSettingsRail, MobileBrowse, PhoneLayout } from '@kolkrabbi/kol-shell'
import { createIndex, search as searchIndex } from '@kolkrabbi/kol-search'
import { DashboardBar, DEPLOY_STATE_LABELS, timeAgo, TrendChart, TopStats } from '@kolkrabbi/kol-dashboards'
import { MILESTONES } from '../milestones.js'
import { useLive, Editing, Sized } from './Sections.jsx'
import {
  umami, getJson, useAsync, RANGE_GROUPS, RANGES, periodOf, intervalsOf, comparisonOf, filterParams, OPS, FILTER_LABEL,
  fmtRange, fmtNum, isDevHost, countryName,
} from './data.js'

const UMAMI_SETTINGS = 'https://kol-umami.vercel.app/websites/fcd04534-5dcd-44a3-b7b1-256cbdf49ab9/settings'
const REPO_URL = 'https://github.com/Tor-Grimsson/kol-ds'
const DOCS_URL = 'https://ui.kolkrabbi.io/apps/metric'
const Visit = ({ href }) => <Button size="xs" iconRight="external-link" className="w-full" onClick={() => window.open(href, '_blank', 'noopener')}>Visit</Button>
const UNIT_LABEL = { minute: 'Minutes', hour: 'Hours', day: 'Days', week: 'Weeks', month: 'Months' }
const COMPARE = [
  { key: 'previous', label: 'Previous period' },
  { key: 'year', label: 'Year over year' },
  { key: 'custom', label: 'Custom period' },
]

const STEPPED = new Set(['day', 'yesterday', 'month', 'lastmonth', 'year'])
const dayStart = (t) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime() }

export default function DemoSeven({ eight = false, nine = false, ten = false, eleven = false }) {
  const mobile = useMobile()
  const [timezone, setTimezone] = useState(() => Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC')
  const [section, setSection] = useState('site')
  const [sites, setSites] = useState([])
  const [editing, setEditing] = useState(false)
  const S = (id, el, className) => (nine ? <Sized id={id} className={className}>{el}</Sized> : el)
  const [tiles, setTiles] = useState(ten ? 'colour' : 'plausible')
  const [keysOpen, setKeysOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [range, setRange] = useState('28d')
  const [custom, setCustom] = useState(null)
  const [compare, setCompare] = useState('off')
  const [customCompare, setCustomCompare] = useState(null)
  const [interval, setInterval_] = useState(null)
  const [weekStart, setWeekStart] = useState(1)
  const [metric, setMetric] = useState('visitors')
  const [site, setSite] = useState(null)
  const [filters, setFilters] = useState([])
  const [dates, setDates] = useState(null)
  const [filterOpen, setFilterOpen] = useState(null)
  const [settings, setSettings] = useState(false)
  const [tick, setTick] = useState(0)

  const realtime = range === 'realtime'
  const period = useMemo(() => (realtime ? { start: Date.now() - 30 * 60000, end: Date.now() } : periodOf(range, custom)), [range, custom, realtime && tick])
  const intervals = realtime ? ['minute'] : intervalsOf(range, period)
  const unit = intervals.includes(interval) ? interval : intervals[0]
  const comparison = realtime || compare === 'off' ? null : comparisonOf(compare, period, customCompare)
  const hostFilter = nine
    ? (sites.length ? [{ key: 'hostname', op: 'eq', value: sites.length === 1 ? sites[0] : sites }] : [])
    : (site ? [{ key: 'hostname', op: 'eq', value: site }] : [])
  const allFilters = [...hostFilter, ...filters]

  useEffect(() => { const t = setInterval(() => setTick((n) => n + 1), 30000); return () => clearInterval(t) }, [])
  const live = useAsync(() => umami('/active', { t: tick }), tick, true)
  const total = useAsync(() => umami('/stats', { startAt: period.start, endAt: period.end, ...filterParams(allFilters) }), JSON.stringify([range, custom, allFilters, realtime && tick]))

  const pickRange = (key) => {
    if (key === 'custom') { setDates('range'); return }
    setRange(key)
    setInterval_(null)
  }
  const toggleCompare = () => setCompare((c) => (c === 'off' ? 'previous' : 'off'))
  const addFilter = (f) => setFilters((fs) => [...fs.filter((x) => x.key !== f.key), f])

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === ',') { e.preventDefault(); setSettings(true); return }
      if (ten && (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setSearchOpen(true); return }
      if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest('input, textarea, select, [contenteditable]') || document.querySelector('[data-dialog]')) return
      if (e.key === ',') { e.preventDefault(); setSettings((s) => !s); return }
      if (ten && e.key.toLowerCase() === 'e') { setEditing((v) => !v); return }
      if (ten && e.key === '?') { setKeysOpen(true); return }
      if (e.key.toLowerCase() === 'x') { toggleCompare(); return }
      const r = RANGES.find((x) => x.k.toLowerCase() === e.key.toLowerCase())
      if (r) { pickRange(r.key); return }
      const hidden = { t: 30, s: 182 }[e.key.toLowerCase()]
      if (hidden) { const end = dayStart(Date.now()) - 1; setCustom({ start: end + 1 - hidden * 86400000, end }); setRange('custom'); setInterval_(null) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const onPickBucket = (t, u) => {
    const d = new Date(t)
    let end
    if (u === 'day') end = t + 86400000 - 1
    else if (u === 'week') end = t + 7 * 86400000 - 1
    else { d.setMonth(d.getMonth() + 1); end = d.getTime() - 1 }
    setCustom({ start: t, end: Math.min(end, Date.now()) })
    setRange('custom')
    setInterval_(null)
  }

  const movePeriod = (dir) => {
    const len = period.end - period.start + 1
    const start = period.start + dir * len
    if (start > Date.now()) return
    setCustom({ start, end: Math.min(start + len - 1, Date.now()) })
    setRange('custom')
  }
  const canForward = period.end < dayStart(Date.now()) - 1

  const exportStats = async () => {
    const { buckets, values } = await seriesFor('visitors', period, unit, allFilters, weekStart)
    const pv = await seriesFor('pageviews', period, unit, allFilters, weekStart)
    const csv = ['date,visitors,pageviews', ...buckets.map((b, i) => `${new Date(b).toISOString()},${values[i]},${pv.values[i]}`)].join('\n')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
    a.download = `kolkrabbi-visitors-${new Date(period.start).toISOString().slice(0, 10)}-${new Date(period.end).toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(a.href)
  }

  const hostRows = useAsync(() => (mobile ? umami('/metrics', { startAt: period.start, endAt: period.end, type: 'hostname' }) : null), JSON.stringify([mobile, period]))
  const hosts = (Array.isArray(hostRows.data) ? hostRows.data : []).map((h) => h.x).filter((h) => !isDevHost(h))
  const visitors = total.data?.visitors || 0
  const cardProps = { period, comparison, filters: allFilters, total: visitors, onFilter: addFilter }

  const current = live.data?.visitors ?? live.data?.x ?? 0
  const liveLabel = `${fmtNum(current)} CURRENT VISITOR${current === 1 ? '' : 'S'}`
  const page = (lv) => {
    const bar = (
      <DashboardBar id="section-site" className={mobile ? 'min-w-0 flex-1' : ''} lead={eleven ? (
          <div className={`flex items-center gap-2 ${mobile ? 'kol-mono-12' : 'kol-ui-value'}`}>
            {!mobile && <span className="text-[var(--kol-ui-meta-ink,var(--kol-oq-48))]">{(sites.length === 1 ? sites[0] : sites.length > 1 ? `${sites.length} sites` : 'kolkrabbi.io').toUpperCase()}</span>}
            {!mobile && <span className="text-[var(--kol-oq-32)]">/</span>}
            <Tooltip label="Click to view realtime dashboard" placement="top">
              <ButtonBase hover={false} onClick={() => pickRange('realtime')} aria-label={liveLabel} className="inline-flex items-center gap-2 mobile:h-11 cursor-pointer select-none text-[var(--kol-ui-row-ink,var(--kol-oq-96))] hover:text-[var(--kol-oq-64)] transition-colors">
                <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--ui-success)' }} />
                {mobile ? fmtNum(current) : liveLabel}
              </ButtonBase>
            </Tooltip>
          </div>
        ) : (<>
        <span className="kol-helper-14 text-fg-96 px-1">{nine ? (sites.length === 1 ? sites[0] : sites.length > 1 ? `${sites.length} sites` : 'kolkrabbi.io') : eight && site ? site : 'kolkrabbi.io'}</span>
        <Tooltip label="Click to view realtime dashboard" placement="top">
        <Button variant="ghost" size="xs" onClick={() => pickRange('realtime')} className="whitespace-nowrap">
          <span className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--ui-success)' }} />
            {fmtNum(live.data?.visitors ?? live.data?.x ?? 0)} current visitor{(live.data?.visitors ?? live.data?.x) === 1 ? '' : 's'}
          </span>
        </Button>
        </Tooltip>
        </>)}>
        <MenuFilter onPick={setFilterOpen} onClear={() => setFilters([])} onRemove={(c) => setFilters((fs) => fs.filter((x) => x.key !== c.key))}
          groups={Object.entries(FILTER_GROUPS).flatMap(([key, g], i) => {
            const row = { key, label: g.label, icon: g.icon, more: g.more, fields: g.fields, disabled: !g.fields.length && FILTER_WHY(key) }
            return i === 0 ? [row, { divider: true }] : [row]
          })}
          active={filters.map((f) => {
            const [group, g] = Object.entries(FILTER_GROUPS).find(([, x]) => x.fields.some((y) => y.key === f.key)) || []
            return { key: f.key, group, field: g?.fields.length > 1 ? f.key : undefined, label: `${FILTER_LABEL[f.key]} ${OPS.find((o) => o.value === f.op).label} ${f.key === 'country' ? countryName(f.value) : f.value}` }
          })} />
        {!mobile && STEPPED.has(range) && (
          <span className="inline-flex items-center">
            <Button variant="ghost" size="xs" iconOnly="chevron-left" aria-label="Previous period" onClick={() => movePeriod(-1)} />
            <Button variant="ghost" size="xs" iconOnly="chevron-right" aria-label="Next period" onClick={() => movePeriod(1)} disabled={!canForward} />
          </span>
        )}
        <DatePicker value={range} onChange={pickRange}
          label={mobile ? <span className="truncate">{range === 'custom' && custom ? fmtRange(custom, false) : RANGES.find((r) => r.key === range)?.label}</span> : range === 'custom' && custom ? fmtRange(custom) : RANGES.find((r) => r.key === range)?.label}
          groups={RANGE_GROUPS.map((g) => g.map((r) => ({ key: r.key, label: r.key === 'custom' && custom ? fmtRange(custom) : r.label, kbd: r.k })))}
          compare={{ label: compare === 'off' ? 'Compare' : 'Disable comparison', kbd: 'X', onClick: toggleCompare }} />
        {!mobile && comparison && (
          <span className="inline-flex items-center gap-2">
            <span className="kol-helper-12 text-fg-64 px-1">vs</span>
            <DatePicker value={compare}
              label={compare === 'custom' && customCompare ? fmtRange(customCompare) : COMPARE.find((c) => c.key === compare)?.label}
              groups={[COMPARE.map((c) => ({ key: c.key, label: c.key === 'custom' && customCompare ? fmtRange(customCompare) : c.label }))]}
              onChange={(key) => (key === 'custom' ? setDates('compare') : setCompare(key))} />
          </span>
        )}
        <Menu align="end" minWidth={224} offset={8} trigger={({ open, props }) => <MenuTrigger open={open} iconOnly={mobile ? 'more' : true} aria-label="Graph settings" {...props} />} items={[
          { heading: 'Graph interval' },
          ...intervals.map((u) => ({ key: u, label: UNIT_LABEL[u], current: u === unit, indicator: u === unit ? 'dot' : undefined, onClick: () => setInterval_(u) })),
          ...(mobile && STEPPED.has(range) ? [
            { divider: true },
            { heading: 'Dates' },
            { key: 'back', label: 'Previous period', onClick: () => movePeriod(-1) },
            { key: 'forward', label: 'Next period', disabled: !canForward, onClick: () => movePeriod(1) },
          ] : []),
          ...(mobile && comparison ? [
            { divider: true },
            { heading: 'Compare with' },
            ...COMPARE.map((c) => ({ key: `vs-${c.key}`, label: c.key === 'custom' && customCompare ? fmtRange(customCompare) : c.label, current: c.key === compare, checked: c.key === compare, onClick: () => (c.key === 'custom' ? setDates('compare') : setCompare(c.key)) })),
          ] : []),
          { divider: true },
          { key: 'export', label: 'Export stats', trailing: 'download', onClick: exportStats },
        ]} />
        {nine && !ten && (
          <Button variant="ghost" size="xs" onClick={() => setEditing((v) => !v)}>{editing ? 'Done' : 'Edit'}</Button>
        )}
        {eight && !eleven && (
          <Button variant="ghost" size="xs" iconOnly="settings-01" aria-label="Settings" onClick={() => setSettings(true)} />
        )}
      </DashboardBar>
    )
    const content = (
      <div className={eleven ? 'flex flex-col' : 'contents'} style={eleven ? { gap: 'var(--kol-gap-wall-grid)' } : undefined}>
      {realtime
        ? <Realtime period={period} filters={allFilters} live={live.data} tick={tick} metric={metric === 'pageviews' ? 'pageviews' : 'visitors'} setMetric={setMetric} />
        : S('stats', <MetricStats variant={eight ? tiles : 'plausible'} period={period} comparison={comparison} unit={unit} filters={allFilters} metric={metric} setMetric={setMetric} onPickBucket={onPickBucket} weekStart={weekStart} traffic={lv?.siteData?.dailyVisits} />)}

      {nine && S('weekday', <WeekdayGrid11 period={period} filters={allFilters} timezone={timezone} />)}

      <div className="grid grid-cols-1 lg:grid-cols-2" style={{ gap: 'var(--kol-gap-wall-grid)' }}>
        {S('sources', <SourcesCard {...cardProps} />)}
        {S('pages', <PagesCard {...cardProps} />)}
        {S('locations', <LocationsCard {...cardProps} />)}
        {S('devices', <DevicesCard {...cardProps} />)}
        {S('behaviours', <BehavioursCard {...cardProps} />, 'lg:col-span-2')}
      </div>
      {ten && [['Code', <CodeSection11 key="c" sanity={lv?.sanityData} />], ['Deploys', <DeploysSection11 key="d" />], ['Storage', <StorageSection11 key="s" />]].map(([title, body]) => (
        <section key={title} id={`section-${title.toLowerCase()}`} className="flex flex-col gap-3 pt-6">
          <h2 className="kol-sans-display-04 text-fg-88">{title}</h2>
          {body}
        </section>
      ))}
      </div>
    )
    const body = <div className={eleven ? 'flex flex-col gap-3' : 'contents'}>{bar}{content}</div>
    const windows = (
      <>
      <DatesDialog
        open={dates != null}
        title={dates === 'compare' ? 'Compare with' : 'Custom range'}
        initial={dates === 'compare' ? customCompare : custom}
        onClose={() => setDates(null)}
        onApply={(p) => {
          if (dates === 'compare') { setCustomCompare(p); setCompare('custom') } else { setCustom(p); setRange('custom'); setInterval_(null) }
          setDates(null)
        }}
      />
      <FilterDialog open={filterOpen} period={period} filters={filters} onClose={() => setFilterOpen(null)}
        onApply={(next) => {
          const keys = filterOpen.field ? [filterOpen.field] : FILTER_GROUPS[filterOpen.group].fields.map((x) => x.key)
          setFilters((fs) => [...fs.filter((f) => !keys.includes(f.key)), ...next]); setFilterOpen(null)
        }} />
      {ten ? (
        <>
          <RailTen eleven={eleven} timezone={timezone} setTimezone={setTimezone} open={settings} onClose={() => setSettings(false)} period={period} sites={sites} setSites={setSites}
            tiles={tiles} setTiles={setTiles} weekStart={weekStart} setWeekStart={setWeekStart} editing={editing} setEditing={setEditing} deploys={lv?.deploys} />
          {eleven
            ? <CommandOverlay open={keysOpen} mode="shortcuts" shortcuts={SHORTCUTS} onClose={() => setKeysOpen(false)} />
            : keysOpen && <ShortcutsOverlay shortcuts={SHORTCUTS} onClose={() => setKeysOpen(false)} />}
          <Search eleven={eleven} open={searchOpen} onClose={() => setSearchOpen(false)} period={period} hosts={hosts}
            metrics={mobile ? tilesOf(tiles).filter((t) => !realtime || t.key === 'visitors' || t.key === 'pageviews') : []}
            onPick={(f) => { if (f.metric) { setMetric(f.metric); document.querySelector('[data-card="stats"]')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }) } else if ('site' in f) setSites(f.site ? [f.site] : []); else if (f.section) document.getElementById(`section-${f.section}`)?.scrollIntoView({ behavior: 'smooth' }); else addFilter(f); setSearchOpen(false) }} />
        </>
      ) : (
      <SettingsDialog open={settings} onClose={() => setSettings(false)} weekStart={weekStart} setWeekStart={setWeekStart}
        eight={eight} nine={nine} period={period} site={site} setSite={setSite} sites={sites} setSites={setSites} tiles={tiles} setTiles={setTiles} />
      )}
      </>
    )
    if (mobile) return (
      <>
        <PhoneLayout data-app="metric">
          <MobileBrowse wide title={<a href="https://kolkrabbi.io" className="text-auto no-underline">METRIC</a>}
            pick={{ name: 'Sites', label: sites.length === 1 ? sites[0] : sites.length > 1 ? `${sites.length} sites` : 'All sites',
              onChange: (h) => setSites((s) => (h === 'all' ? [] : s.includes(h) ? s.filter((x) => x !== h) : [...s, h])),
              options: [{ value: 'all', label: 'All sites', checked: !sites.length }, ...hosts.map((h) => ({ value: h, label: h, checked: sites.includes(h) }))] }}
            onSettings={() => setSettings(true)}
            search={{ value: '', readOnly: true, placeholder: 'Search metrics', 'aria-haspopup': 'dialog', onClick: () => setSearchOpen(true), onKeyDown: (e) => { if (e.key === 'Enter') setSearchOpen(true) } }}
            row={bar}>
            <div className="text-fg-88" data-type-free>{content}</div>
          </MobileBrowse>
        </PhoneLayout>
        {windows}
      </>
    )
    return (
    <>
    <div className={eleven ? 'kol-shell-page text-fg-88 flex flex-col' : 'min-h-screen bg-surface-primary text-fg-88 p-4 md:p-10 flex flex-col'} style={{ gap: eleven ? 24 : 'var(--kol-gap-wall-grid)' }}>

      <div className={`flex items-center justify-between gap-4 `}>
        <h1>
          <a href="https://kolkrabbi.io" className={`kol-sans-display-03 text-auto no-underline hover:opacity-80 transition-opacity ${eleven ? 'block leading-none' : ''}`}>METRIC</a>
        </h1>
        {eleven && (
          <div className="kol-tone-primary flex items-center gap-2 min-w-0">
          <SitesPicker period={period} sites={sites} setSites={setSites} />
          <Tooltip label="Settings">
            <IconFrame name="settings-01" size="sm" onClick={() => setSettings(true)} aria-label="Settings" />
          </Tooltip>
          </div>
        )}
      </div>
      {body}
      {windows}
    </div>
    </>
    )
  }
  return nine ? <Nine.Provider value><Ten.Provider value={ten}><Eleven.Provider value={eleven}><Editing.Provider value={editing}><WithLive render={page} /></Editing.Provider></Eleven.Provider></Ten.Provider></Nine.Provider> : page(null)
}

const WithLive = ({ render }) => render(useLive())

const FILTER_GROUPS = {
  segment: { label: 'Segment', icon: 'star', more: true, fields: [] },
  page: { label: 'Page', icon: 'file', more: true, fields: [{ key: 'path', type: 'path', label: 'Page' }] },
  hostname: { label: 'Hostname', icon: 'globe', fields: [{ key: 'hostname', type: 'hostname' }] },
  source: { label: 'Source', icon: 'external-link', more: true, fields: [{ key: 'referrer', type: 'referrer', label: 'Source' }] },
  utm: { label: 'UTM tags', icon: 'target', more: true, fields: [] },
  location: { label: 'Location', icon: 'pushpin', more: true, fields: [{ key: 'country', type: 'country', label: 'Country' }, { key: 'region', type: 'region', label: 'Region' }, { key: 'city', type: 'city', label: 'City' }] },
  screen: { label: 'Screen size', icon: <IconIdentity name="monitor" size={16} />, fields: [{ key: 'device', type: 'device', label: 'Device' }] },
  browser: { label: 'Browser', icon: 'layout', more: true, fields: [{ key: 'browser', type: 'browser', label: 'Browser' }] },
  os: { label: 'Operating system', icon: 'desktop', more: true, fields: [{ key: 'os', type: 'os', label: 'Operating system' }] },
  goal: { label: 'Goal', icon: 'check', fields: [{ key: 'event', type: 'event' }] },
  property: { label: 'Property', icon: 'hash-01', more: true, fields: [] },
}

const FILTER_WHY = (key) => (key === 'segment' ? 'No segments saved in Umami' : key === 'property' ? 'No properties recorded yet' : 'Umami cannot filter by this')

function FilterDialog({ open, period, filters, onClose, onApply }) {
  const group = open?.group
  const g0 = group ? FILTER_GROUPS[group] : null
  const g = g0 && open.field ? { ...g0, label: g0.fields.find((f) => f.key === open.field).label, fields: g0.fields.filter((f) => f.key === open.field) } : g0
  const [rows, setRows] = useState([])
  useEffect(() => {
    if (g) setRows(g.fields.map((f) => filters.find((x) => x.key === f.key) || { key: f.key, op: 'eq', value: '' }))
  }, [group, open?.field])
  const suggestions = useAsync(
    () => (g ? Promise.all(g.fields.map((f) => umami('/metrics', { startAt: period.start, endAt: period.end, type: f.type }))) : null),
    JSON.stringify([group, open?.field, period]),
  )
  const set = (i, patch) => setRows(rows.map((x, k) => (k === i ? { ...x, ...patch } : x)))
  const listOf = (i) => (suggestions.data?.[i] || []).map((s) => s.x).filter((x) => x != null)
  const pickable = (r, i) => (r.op === 'eq' || r.op === 'neq') && listOf(i).length > 0
  const valueOf = (r, i) => (pickable(r, i) ? (listOf(i).includes(r.value) ? r.value : listOf(i)[0]) : r.value)
  return (
    <ModalDialog open={!!g} onClose={onClose} title={g ? `Filter by ${g.label}` : ''}>
      {g && (
        <form className="flex flex-col gap-4 p-5"
          onSubmit={(e) => { e.preventDefault(); onApply(rows.map((r, i) => ({ ...r, value: String(valueOf(r, i)).trim() })).filter((r) => r.value)) }}>
          {rows.map((r, i) => (
            <div key={r.key} className="flex flex-col gap-2">
              <span className="kol-helper-12 text-fg-64">{FILTER_LABEL[r.key]}</span>
              <div className="flex gap-2">
                <MenuDropdown size="xs" variant="outline" ariaLabel="Operator" options={OPS} value={r.op} onChange={(op) => set(i, { op })} />
                {pickable(r, i) ? (
                  <MenuDropdown size="xs" variant="outline" className="flex-1 min-w-0" ariaLabel={FILTER_LABEL[r.key]} value={valueOf(r, i)} onChange={(value) => set(i, { value })}
                    options={listOf(i).map((x) => ({ value: x, label: r.key === 'country' ? `${countryName(x)} (${x})` : x }))} />
                ) : (
                  <Input variant="outline" size="xs" className="flex-1 min-w-0" aria-label={FILTER_LABEL[r.key]} value={r.value}
                    placeholder={`Select ${FILTER_LABEL[r.key].toLowerCase()}`} onChange={(e) => set(i, { value: e.target.value })} />
                )}
              </div>
            </div>
          ))}
          <div className="flex gap-2 justify-end">
            <Button size="xs" onClick={onClose}>Cancel</Button>
            <Button size="xs" type="submit">Apply filter</Button>
          </div>
        </form>
      )}
    </ModalDialog>
  )
}

function DatesDialog({ open, title, initial, onClose, onApply }) {
  const iso = (t) => new Date(t - new Date(t).getTimezoneOffset() * 60000).toISOString().slice(0, 10)
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  useEffect(() => {
    if (!open) return
    const now = Date.now()
    setFrom(iso(initial?.start ?? now - 7 * 86400000))
    setTo(iso(initial?.end ?? now))
  }, [open])
  return (
    <ModalDialog open={open} onClose={onClose} title={title} width={420}>
      <form className="flex flex-col gap-4" style={{ padding: 'var(--kol-pad-card-lg)' }}
        onSubmit={(e) => {
          e.preventDefault()
          const s = dayStart(new Date(`${from}T00:00`).getTime())
          const t = dayStart(new Date(`${to}T00:00`).getTime()) + 86400000 - 1
          if (s <= t) onApply({ start: s, end: Math.min(t, Date.now()) })
        }}>
        <div className="flex gap-2">
          <Input type="date" variant="outline" size="xs" value={from} max={to} onChange={(e) => setFrom(e.target.value)} className="flex-1" />
          <Input type="date" variant="outline" size="xs" value={to} min={from} onChange={(e) => setTo(e.target.value)} className="flex-1" />
        </div>
        <div className="flex gap-2">
          <Button variant="primary" size="xs" type="submit">Apply</Button>
          <Button variant="ghost" size="xs" onClick={onClose}>Cancel</Button>
        </div>
      </form>
    </ModalDialog>
  )
}

function SettingsDialog({ open, onClose, weekStart, setWeekStart, eight, nine, period, site, setSite, sites, setSites, tiles, setTiles }) {
  if (!open) return null
  return (
    <SettingsPanel variant="rail" title="Settings" onClose={onClose}>
      {nine ? <SiteToggles period={period} sites={sites} setSites={setSites} /> : eight && <SiteSettings period={period} site={site} setSite={setSite} />}
      <LabeledControl label="Week starts" align="fill">
        <MenuDropdown ariaLabel="Week starts" value={weekStart} onChange={setWeekStart} options={[{ value: 1, label: 'Monday' }, { value: 0, label: 'Sunday' }]} className="w-full" />
      </LabeledControl>
      {eight && (
        <LabeledControl label="Stat tiles" align="fill">
          <MenuDropdown ariaLabel="Stat tiles" value={tiles} onChange={setTiles} options={[{ value: 'plausible', label: 'Plausible' }, { value: 'colour', label: 'Colour' }]} className="w-full" />
        </LabeledControl>
      )}
    </SettingsPanel>
  )
}

function SiteToggles({ period, sites, setSites }) {
  const hosts = useAsync(() => umami('/metrics', { startAt: period.start, endAt: period.end, type: 'hostname' }), JSON.stringify(period))
  const list = (Array.isArray(hosts.data) ? hosts.data : []).map((h) => h.x).filter((h) => !isDevHost(h))
  const flip = (h, on) => setSites((s) => (on ? [...s, h] : s.filter((x) => x !== h)))
  return (
    <>
      <LabeledControl label="Sites" align="fill" labelWidth={72}>
        <div className="flex flex-col gap-2">
          <Checkbox label="All sites" checked={!sites.length} onChange={() => setSites([])} />
          {list.map((h) => <Checkbox key={h} label={h} checked={sites.includes(h)} onChange={(on) => flip(h, on)} />)}
        </div>
      </LabeledControl>
      <LabeledControl label="Umami" align="fill">
        <Button variant="ghost" size="xs" iconOnly="external-link" aria-label="Umami site settings" onClick={() => window.open(UMAMI_SETTINGS, '_blank', 'noopener')} />
      </LabeledControl>
    </>
  )
}

function SiteSettings({ period, site, setSite }) {
  const hosts = useAsync(() => umami('/metrics', { startAt: period.start, endAt: period.end, type: 'hostname' }), JSON.stringify(period))
  const list = (Array.isArray(hosts.data) ? hosts.data : []).map((h) => h.x).filter((h) => !isDevHost(h))
  return (
    <>
      <LabeledControl label="Site" align="fill">
        <MenuDropdown ariaLabel="Site" value={site || '__all__'} onChange={(v) => setSite(v === '__all__' ? null : v)} options={[{ value: '__all__', label: 'All sites' }, ...list.map((h) => ({ value: h, label: h }))]} className="w-full" />
      </LabeledControl>
      <LabeledControl label="Site settings" align="fill">
        <Button variant="ghost" size="xs" iconOnly="external-link" aria-label="Site settings" onClick={() => window.open(UMAMI_SETTINGS, '_blank', 'noopener')} />
      </LabeledControl>
    </>
  )
}

function Realtime({ period, filters, live, tick, metric, setMetric }) {
  const f = filterParams(filters)
  const stats = useAsync(() => umami('/stats', { startAt: period.start, endAt: period.end, ...f }), JSON.stringify([filters, tick]), true)
  const series = useAsync(() => Promise.all([seriesFor(metric, period, 'minute', filters, 1), null]), JSON.stringify([filters, tick, metric]), true)
  const tabs = [
    { key: 'live', label: 'Current visitors', value: live?.visitors ?? 0, dot: true },
    { key: 'visitors', label: 'Unique visitors (last 30 min)', value: stats.data?.visitors ?? 0 },
    { key: 'pageviews', label: 'Total pageviews (last 30 min)', value: stats.data?.pageviews ?? 0 },
  ]
  return (
    <TopStats variant="realtime" items={tabs.map((t) => ({ key: t.key, label: t.label, value: fmtNum(t.value), dot: t.dot, disabled: t.key === 'live' }))} selected={metric} onSelect={setMetric}>
      <TrendChart metric={METRICS.find((m) => m.key === metric)} series={series.data} loading={series.loading} unit="minute" period={period} onPick={() => {}} />
    </TopStats>
  )
}

const SHORTCUTS = [
  { section: 'Dates', items: [
    ...RANGES.filter((r) => r.key !== 'yesterday').map((r) => ({ id: r.key, label: r.label, combo: r.k })),
    { id: 't30', label: 'Last 30 days', combo: 'T' },
    { id: 's6m', label: 'Last 6 months', combo: 'S' },
    { id: 'cmp', label: 'Compare', combo: 'X' },
  ] },
  { section: 'Page', items: [
    { id: 'edit', label: 'Edit layout', combo: 'E' },
    { id: 'settings', label: 'Settings', combo: ',' },
    { id: 'keys', label: 'Shortcuts', combo: '?' },
    { id: 'search', label: 'Search', combo: '⌘K' },
    { id: 'close', label: 'Close', combo: 'Esc' },
  ] },
]

function SitesPicker({ period, sites, setSites, className = 'min-w-0 max-w-[45vw] md:w-48 md:max-w-none' }) {
  const hosts = useAsync(() => umami('/metrics', { startAt: period.start, endAt: period.end, type: 'hostname' }), JSON.stringify(period))
  const list = (Array.isArray(hosts.data) ? hosts.data : []).map((h) => h.x).filter((h) => !isDevHost(h))
  return (
    <SettingsMulti noun="sites" className={className} options={list.map((h) => ({ value: h, label: h }))} selected={sites}
      onToggle={(h) => setSites((s) => (s.includes(h) ? s.filter((x) => x !== h) : [...s, h]))} />
  )
}

const TIMEZONES = (own) => [...new Set([own, 'UTC', 'Europe/London', 'Europe/Berlin', 'America/New_York', 'America/Los_Angeles', 'Asia/Tokyo'])].map((z) => ({ value: z, label: z === own ? `${z} (yours)` : z }))

function RailTen({ eleven, timezone, setTimezone, open, onClose, period, sites, setSites, tiles, setTiles, weekStart, setWeekStart, editing, setEditing, deploys }) {
  const hosts = useAsync(() => umami('/metrics', { startAt: period.start, endAt: period.end, type: 'hostname' }), JSON.stringify(period))
  const list = (Array.isArray(hosts.data) ? hosts.data : []).map((h) => h.x).filter((h) => !isDevHost(h))
  const latest = deploys?.[0]
  const yearly = useAsync(() => getJson(`/api/demo5-deploys?range=${365 * 86400000}`), 'deploys-365d')
  const projectOf = Object.fromEntries((yearly.data?.deploys ?? []).map((x) => [x.id, x.project]))
  const sections = [
    { label: 'Site', rows: [
      ...(eleven ? [] : [{ id: 'sites', label: 'Sites', render: () => <SettingsMulti noun="sites" options={list.map((h) => ({ value: h, label: h }))} selected={sites} onToggle={(h) => setSites((s) => (s.includes(h) ? s.filter((x) => x !== h) : [...s, h]))} /> }]),
      { id: 'umami', label: 'Umami', align: eleven ? 'fill' : undefined, render: () => (eleven
        ? <Visit href={UMAMI_SETTINGS} />
        : <Button variant="ghost" size="xs" iconOnly="external-link" aria-label="Umami site settings" onClick={() => window.open(UMAMI_SETTINGS, '_blank', 'noopener')} />) },
      ...(eleven ? [
        { id: 'github', label: 'GitHub', align: 'fill', render: () => <Visit href={REPO_URL} /> },
        { id: 'docs', label: 'Docs', align: 'fill', render: () => <Visit href={DOCS_URL} /> },
      ] : []),
    ] },
    { label: 'View', rows: [
      { id: 'tiles', label: 'Stat tiles', type: 'choice', value: tiles, onChange: setTiles, options: [{ value: 'colour', label: 'Colour' }, { value: 'plausible', label: 'Plausible' }] },
      { id: 'week', label: 'Week starts', type: 'choice', value: weekStart, onChange: setWeekStart, options: [{ value: 1, label: 'Monday' }, { value: 0, label: 'Sunday' }] },
      ...(eleven ? [{ id: 'tz', label: 'Time zone', type: 'choice', value: timezone, onChange: setTimezone, options: TIMEZONES(timezone) }] : []),
      { id: 'edit', label: 'Edit layout', type: 'switch', on: editing, onChange: setEditing },
    ] },
    ...(eleven ? [] : [{ label: 'Deploys', rows: [
      { id: 'latest', label: 'Latest', value: latest ? `${DEPLOY_STATE_LABELS[latest.state] || latest.state} · ${timeAgo(latest.created)}` : 'None' },
      ...MILESTONES.slice(0, 4).map((m, i) => ({ id: `m${i}`, label: m.date.slice(5), value: m.text })),
    ] }]),
  ]
  const extra = eleven ? [{ id: 'deploys', label: 'Deploys', draw: () => (
    <SettingsSections divided sections={[
      ...(latest ? [{ label: 'Latest deploy', rows: [{ id: 'latest', label: DEPLOY_STATE_LABELS[latest.state] || latest.state, value: timeAgo(latest.created) }] }] : []),
      ...(deploys?.length ? [{ label: 'Recent deploys', rows: deploys.slice(0, 10).map((d) => ({ id: d.id, label: projectOf[d.id] ?? d.url.split('-')[0], value: (
        <a href={`https://${d.url}`} target="_blank" rel="noopener noreferrer" className="kol-mono-12 text-body no-underline hover:text-fg-96 transition-colors">
          {`${DEPLOY_STATE_LABELS[d.state] || d.state} · ${timeAgo(d.created)}`}
        </a>
      ) })) }] : []),
      { label: 'Deploys', rows: MILESTONES.map((m, i) => ({ id: `m${i}`, label: m.date, value: m.text, stack: true })) },
    ]} />
  ) }] : []
  return <HubSettingsRail frame="window" open={open} onClose={onClose} sections={sections} shortcuts={SHORTCUTS} extra={extra} />
}

const SEARCH_TYPES = [['path', 'path', 'Page'], ['referrer', 'referrer', 'Source'], ['country', 'country', 'Country'], ['browser', 'browser', 'Browser'], ['os', 'os', 'Operating system']]
function Search({ eleven, open, onClose, period, hosts, metrics, onPick }) {
  const [q, setQ] = useState('')
  const data = useAsync(() => (open ? Promise.all(SEARCH_TYPES.map(([type]) => umami('/metrics', { startAt: period.start, endAt: period.end, type }))) : null), JSON.stringify([open, period]))
  const siteRows = hosts.length ? [{ id: 'site:all', label: 'All sites', item: { site: null } }, ...hosts.map((h) => ({ id: `site:${h}`, label: h, item: { site: h } }))] : []
  const index = useMemo(() => createIndex([
    ...metrics.map((m) => ({ id: `metric:${m.key}`, title: m.label, metric: m.key })),
    ...siteRows.map((x) => ({ id: x.id, title: x.label, kind: 'Site', ...x.item })),
    ...(data.data || []).flatMap((rows, i) => (Array.isArray(rows) ? rows : []).filter((r) => r.x).map((r) => {
    const [, key, kind] = SEARCH_TYPES[i]
    return { id: `${key}:${r.x}`, title: key === 'country' ? countryName(r.x) : r.x, kind, key, value: r.x }
  }))]), [data.data, hosts.join(), metrics.map((m) => m.key).join()])
  const results = q ? searchIndex(index, q, { limit: 30 }).results.map(({ item }) => ({ id: item.id, label: item.title, group: item.kind ?? 'Metric', item })) : []
  useEffect(() => { if (!open) setQ('') }, [open])
  const suggestions = eleven ? [
    ...(metrics.length ? [{ id: 'metrics', label: 'Metrics', items: metrics.map((m) => ({ id: `metric:${m.key}`, label: m.label, item: { metric: m.key } })), open: true }] : []),
    { id: 'sections', label: 'Sections', items: ['Site', 'Code', 'Deploys', 'Storage'].map((x) => ({ id: `section:${x}`, label: x, item: { section: x.toLowerCase() } })), open: true },
    ...(siteRows.length ? [{ id: 'sites', label: 'Sites', items: siteRows, open: true }] : []),
    ...SEARCH_TYPES.map(([type, key, kind], i) => ({
      id: `kind:${type}`, label: kind,
      items: (Array.isArray(data.data?.[i]) ? data.data[i] : []).filter((r) => r.x).slice(0, 12).map((r) => ({ id: `${key}:${r.x}`, label: key === 'country' ? countryName(r.x) : r.x, item: { key, value: r.x } })),
    })),
  ] : []
  return (
    <CommandOverlay open={open} onClose={onClose} query={q} onQueryChange={setQ} results={results} suggestions={suggestions} placeholder="Search"
      selectLabel={eleven ? 'Filter' : undefined}
      onSelect={(r) => onPick(r.item.metric || r.item.section || 'site' in r.item ? r.item : { key: r.item.key, op: 'eq', value: r.item.value })} />
  )
}
