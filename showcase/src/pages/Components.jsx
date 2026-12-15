import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ContentFilters, EmptyState, TabsRow, SettingsMulti } from '@kolkrabbi/kol-component'
import { useParams, useSearchParams } from 'react-router-dom'
import HomeDoc from '../lib/HomeDoc.jsx'
import CompositionDiagram from '../lib/CompositionDiagram.jsx'
import { DocSection } from '@kolkrabbi/kol-workshop'
import { LADDER } from './Library.jsx'
import PreviewStage from '../lib/PreviewStage.jsx'
import Fit from '../lib/Fit.jsx'
import { groupComponents, FUNCTIONS, TOTAL, TOP_LEVEL, hasPreview, packageLabel } from '../nav/registry.js'
import { useGrouping, GROUP_OPTIONS } from '../lib/grouping.jsx'

/**
 * Components index — grouped by the active axis (Function default / Atomic),
 * A→Z within each group, function chips as a cross-cutting filter. Cards flow
 * in waterfall columns with a capped preview so tall previews can't blow holes
 * in the layout.
 *
 * THE FILTER ROW IS `ContentFilters`, THE ORGANISM (2026-09-02 — the showcase
 * held to the DS's own full-consumption law, check 5: "no hand-rolled chrome
 * the DS ships"). This page carried an Input + a hand-mapped chip row + its
 * own "N of N" — the organism's exact anatomy, re-implemented in the one repo
 * that ships it. Search, the Function group and the count are the organism's
 * now; the grouping into sections stays this page's, done inside `renderItem`
 * over the rows the organism hands back.
 */

function useInView(rootMargin = '250px') {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    if (inView || !ref.current) return
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect() } },
      { rootMargin },
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [inView, rootMargin])
  return [ref, inView]
}

function ComponentCard({ c }) {
  const [ref, inView] = useInView()
  return (
    <div className="group relative mb-4 break-inside-avoid overflow-hidden rounded-[var(--kol-radius-sm)] border border-fg-12 transition-colors hover:border-fg-24">
      <div ref={ref} data-toc-skip className="pointer-events-none flex h-56 items-center justify-center overflow-hidden bg-fg-02 p-5">
        {c.preview && inView ? (
          <Fit>{c.preview.Card ? <c.preview.Card /> : <PreviewStage entry={c.preview} />}</Fit>
        ) : (
          <span className="kol-mono-12 text-meta opacity-50">{c.displayName}</span>
        )}
      </div>
      <div className="flex items-baseline justify-between gap-2 border-t border-fg-08 px-4 py-3">
        <span className="kol-sans-body-02 text-emphasis">{c.displayName}</span>
        <span className="kol-helper-10 uppercase text-meta">{FUNCTIONS[c.function]}</span>
      </div>
      <Link to={`/components/${c.slug}`} className="absolute inset-0" aria-label={c.displayName} />
    </div>
  )
}

export function TierHome() {
  const { tier } = useParams()
  return <Components tier={tier} />
}

export function FunctionHome() {
  const { fn } = useParams()
  return <Components fn={fn} />
}

export function FamilyHome() {
  const { family } = useParams()
  return <Components family={family} />
}

export default function Components({ tier, fn, family }) {
  const { mode: gMode, setMode, unpreviewed } = useGrouping()
  const [params] = useSearchParams()
  const mode = tier ? 'atomic' : fn ? 'function' : family ? 'family' : gMode
  const groups = useMemo(() => groupComponents(mode, unpreviewed ? TOP_LEVEL : TOP_LEVEL.filter(hasPreview)).filter(([k]) => (!tier || k === tier) && (!fn || k === fn) && (!family || k === family)), [mode, tier, fn, family, unpreviewed])
  const items = useMemo(
    () => groups.flatMap(([key, label, list]) => list.map((c) => ({ ...c, group: key, groupLabel: label, fnLabel: FUNCTIONS[c.function], pkgLabel: packageLabel(c.pkgDir) }))),
    [groups],
  )
  const regroup = (rows) => groups
    .map(([key, label]) => [key, label, rows.filter((c) => c.group === key)])
    .filter(([, , list]) => list.length)

  const renderRows = (rows) => {
    const grouped = regroup(rows)
    return grouped.length === 0
      ? <EmptyState eyebrow="No results" title="No components match." body="Clear the search or the filters." />
      : (
        <div className="flex flex-col gap-8">
          {grouped.map(([key, label, list]) => (
            <section key={key} id={key} className="scroll-mt-20">
              <h2 className="kol-helper-10 uppercase tracking-widest text-meta mb-4 border-b border-fg-08 pb-2">
                {label} · {list.length}
              </h2>
              <div className="gap-4 [columns:4_20rem]">
                {list.map((c) => <ComponentCard key={c.name} c={c} />)}
              </div>
            </section>
          ))}
        </div>
      )
  }

  const packages = useMemo(() => [...new Set(items.map((c) => c.pkgLabel))].sort(), [items])
  const [off, setOff] = useState(() => new Set())
  const shownPackages = packages.filter((p) => !off.has(p))

  return (
    <div className="flex flex-col gap-8">
      <HomeDoc key={tier ?? fn ?? 'components'} id={tier ?? (fn ? `function-${fn}` : 'components')} />

      {!tier && !fn && <DocSection id="the-ladder" title="The ladder"><CompositionDiagram node={LADDER} /></DocSection>}

      {!tier && !fn && (
        <div className="flex items-center gap-3">
          <span className="kol-doc-eyebrow">Group by</span>
          <TabsRow variant="track" choice fill={false} tabs={GROUP_OPTIONS} value={mode} onChange={setMode} />
        </div>
      )}

      {tier ? (
        <>
          <div className="flex items-center gap-4 border-b border-fg-08 pb-3">
            <span className="kol-doc-eyebrow">All components</span>
            <div className="ml-auto w-56">
              <SettingsMulti
                noun="packages"
                options={packages.map((p) => ({ value: p, label: p }))}
                selected={shownPackages}
                onToggle={(p) => setOff((prev) => { const next = new Set(prev); next.has(p) ? next.delete(p) : next.add(p); return next })}
              />
            </div>
          </div>
          {renderRows(items.filter((c) => !off.has(c.pkgLabel)))}
        </>
      ) : (
      <ContentFilters
        key={params.toString()}
        initialFilters={[
          ...(params.get('function') && FUNCTIONS[params.get('function')] ? [`fnLabel:${FUNCTIONS[params.get('function')]}`] : []),
          ...(params.get('package') ? [`pkgLabel:${packageLabel(params.get('package'))}`] : []),
        ]}
        items={items}
        title="All components"
        totalCount={tier || fn || !unpreviewed ? items.length : TOTAL}
        searchKeys={['name', 'displayName']}
        filterGroups={[
          { label: 'Function', key: 'fnLabel', values: Object.values(FUNCTIONS) },
          { label: 'Package', key: 'pkgLabel', values: [...new Set(items.map((c) => c.pkgLabel))] },
        ]}
        mutuallyExclusiveFilters={['fnLabel', 'pkgLabel']}
        showCountOnlyWhenFiltering
        renderItem={renderRows}
      />
      )}
    </div>
  )
}
