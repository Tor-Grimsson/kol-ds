import { useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Tile } from '../lib/LandingWall.jsx'
import { useNavigate, Link } from 'react-router-dom'
import { ShellContentWidthContext, ShellNavCollapsedContext, ShellTocCollapsedContext } from '@kolkrabbi/kol-workshop'
import { Button, SectionHero, Tag } from '@kolkrabbi/kol-component'
import { slugify, COMPONENTS } from '../nav/registry.js'
import { labelFromSlug } from '../nav/labels.js'
import PreviewStage from '../lib/PreviewStage.jsx'
import Fit from '../lib/Fit.jsx'
import ErrorBoundary from '../lib/ErrorBoundary.jsx'
import { PREVIEWS } from '../lib/previews-registry.js'
import { BLOCKS } from '../lib/blocks-registry.js'
import useMetricsData, { timeAgo } from '../data/metrics/useMetricsData.js'
import componentPkg from '../../../packages/component/package.json'
import {
  DashMetricCard,
  DashChartCard,
  DashListCard,
  DashFeaturedCard,
  DashAlertCard,
  DashTableCard,
  DashStackedBarCard,
  LineChart,
  DonutChart,
  Sparkline,
} from '@kolkrabbi/kol-dashboards'

/**
 * Home — the KOL design-system front door.
 *
 * shadcn-style landing: top nav (no sidebar — BOTH rails shed through the
 * shell's collapse seams, so this is the one page that arrives without the
 * docs furniture), a full-height text hero, then a dense
 * columns-masonry "bento wall" of RICH composed cards — real metrics
 * dashboards (offline mock data), copy-pasteable blocks, and a few atomic
 * component previews for rhythm. Every tile is a live @kolkrabbi render,
 * error-boundaried — the page is the proof.
 */

const PALETTE = [
  'var(--kol-palette-blue)',
  'var(--kol-palette-green)',
  'var(--kol-palette-orange)',
  'var(--kol-palette-purple)',
  'var(--kol-palette-red)',
  'var(--kol-palette-teal)',
  'var(--kol-palette-yellow)',
]

const dailyToSeries = (visits) => [
  { data: visits.map((d) => ({ y: d.win })), color: 'var(--kol-palette-green)', fill: true },
  { data: visits.map((d) => ({ y: d.draw })), color: 'var(--kol-palette-blue)', fill: true },
  { data: visits.map((d) => ({ y: d.loss })), color: 'var(--kol-palette-red)', fill: true },
]

const devicesToSegments = (devices) =>
  devices.map((d, i) => ({ value: d.count, label: d.range, color: PALETTE[i % PALETTE.length] }))

const deploysToRows = (deploys) =>
  deploys.slice(0, 8).map((d) => ({
    state: d.state,
    time: timeAgo(d.created),
    duration: d.duration ? `${d.duration}s` : '—',
    branch: d.branch,
  }))

const DEPLOY_COLUMNS = [
  { header: 'Status', accessor: 'state' },
  { header: 'Time', accessor: 'time' },
  { header: 'Build', accessor: 'duration' },
  { header: 'Branch', accessor: 'branch' },
]

function Ghost({ h }) {
  return (
    <div
      className="mb-5 break-inside-avoid rounded border border-fg-04 p-4"
      style={{ height: h }}
    >
      <div className="mb-4 h-2 w-1/3 rounded-full bg-fg-04" />
      <div className="flex flex-col gap-2">
        <div className="h-2 w-full rounded-full bg-fg-02" />
        <div className="h-2 w-5/6 rounded-full bg-fg-02" />
        <div className="h-2 w-2/3 rounded-full bg-fg-02" />
      </div>
    </div>
  )
}

const GHOST_HEIGHTS = [148, 210, 120, 268, 160, 184, 128, 232, 152, 200]

function GhostFlank({ side }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 hidden overflow-hidden xl:block"
      style={{
        [side]: 0,
        width: 'max(0px, calc((100vw - var(--kol-content-shell)) / 2 - 8px))',
        maskImage: `linear-gradient(to ${side}, black 8%, transparent 72%)`,
        WebkitMaskImage: `linear-gradient(to ${side}, black 8%, transparent 72%)`,
      }}
    >
      <div className="columns-1 gap-5 p-4 opacity-40 2xl:columns-2">
        {GHOST_HEIGHTS.map((h, i) => <Ghost key={i} h={h} />)}
      </div>
    </div>
  )
}

const MORE_BATCH = 12

const stageNode = (Component, stage) => (
  <div className="flex justify-center">
    <PreviewStage entry={{ Component, stage }} />
  </div>
)

export default function Home() {
  const navigate = useNavigate()
  const setContentWidth = useContext(ShellContentWidthContext)
  const setNavCollapsed = useContext(ShellNavCollapsedContext)
  const setTocCollapsed = useContext(ShellTocCollapsedContext)
  useLayoutEffect(() => {
    setContentWidth?.('none')
    setNavCollapsed?.(true)
    setTocCollapsed?.(true)
    return () => {
      setContentWidth?.('canvas')
      setNavCollapsed?.(false)
      setTocCollapsed?.(false)
    }
  }, [setContentWidth, setNavCollapsed, setTocCollapsed])

  const [revealed] = useState(() => {
    try { return sessionStorage.getItem('kol-home-revealed') === '1' } catch { return false }
  })
  const wallRef = useRef(null)
  useEffect(() => {
    if (revealed || !wallRef.current) return
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target) }
    }, { rootMargin: '0px 0px -10% 0px' })
    wallRef.current.querySelectorAll('.kol-reveal-group').forEach((el) => io.observe(el))
    try { sessionStorage.setItem('kol-home-revealed', '1') } catch {   }
    return () => io.disconnect()
  }, [revealed])

  const { siteData, deploys, b2Data } = useMetricsData()
  const {
    dailyVisits = [],
    visitors,
    pageviews,
    session,
    totalVisitsMonth,
    topPages = [],
    topCountries = [],
    devices = [],
    totalSessions,
  } = siteData

  const block = (key) => {
    const b = BLOCKS.find((x) => x.key === key)
    return b ? { label: b.title, to: `/modules/${key}`, node: stageNode(b.Component, b.stage) } : null
  }
  const preview = (name) => ({ label: labelFromSlug(name), to: `/components/${slugify(name)}`, node: stageNode(PREVIEWS[name]?.Component, PREVIEWS[name]?.stage) })
  const compTo = (name) => `/components/${slugify(name)}`

  const hasDaily = dailyVisits.length > 2

  const [extra, setExtra] = useState(0)

  const tiles = useMemo(() => [
    {
      label: 'Analytics · visitors',
      to: compTo('DashMetricCard'),
      node: (
        <DashMetricCard
          label="Visitors (30d)"
          value={visitors?.today}
          delta={visitors?.delta}
          borderColor="var(--kol-palette-blue)"
          sparkline={hasDaily ? <Sparkline data={dailyVisits.map((d) => d.total)} height={24} fill color="var(--kol-palette-blue)" /> : null}
        />
      ),
    },
    block('inspector-panel'),
    {
      label: 'Analytics · site traffic',
      to: compTo('DashFeaturedCard'),
      node: (
        <DashFeaturedCard
          badge="Last 30 days"
          title="Site traffic"
          icon="trending-up"
          description="New visitors, returning visitors, and bounces."
          metricLabel="Total visits"
          metricValue={totalVisitsMonth}
          chart={hasDaily ? <LineChart series={dailyToSeries(dailyVisits)} height={180} showArea /> : null}
          legends={[
            { label: 'New', detail: dailyVisits.reduce((s, d) => s + d.win, 0).toLocaleString(), className: 'chart-color-green' },
            { label: 'Returning', detail: dailyVisits.reduce((s, d) => s + d.draw, 0).toLocaleString(), className: 'chart-color-blue' },
            { label: 'Bounced', detail: dailyVisits.reduce((s, d) => s + d.loss, 0).toLocaleString(), className: 'chart-color-red' },
          ]}
        />
      ),
    },
    preview('Button'),
    {
      label: 'Analytics · top pages',
      to: compTo('DashListCard'),
      node: (
        <DashListCard
          variant="meter"
          title="Top pages"
          subtitle="By pageviews"
          icon="bookmark"
          items={topPages}
          footer="Last 30 days"
        />
      ),
    },
    block('color-picker'),
    {
      label: 'Analytics · pageviews',
      to: compTo('DashMetricCard'),
      node: (
        <DashMetricCard
          label="Pageviews (30d)"
          value={pageviews?.today}
          delta={pageviews?.delta}
          borderColor="var(--kol-palette-green)"
          sparkline={hasDaily ? <Sparkline data={dailyVisits.map((d) => d.win + d.draw)} height={24} fill color="var(--kol-palette-green)" /> : null}
        />
      ),
    },
    {
      label: 'Infra · recent deploys',
      to: compTo('DashTableCard'),
      node: (
        <DashTableCard
          title="Recent deploys"
          subtitle="Vercel deployment history"
          columns={DEPLOY_COLUMNS}
          rows={deploysToRows(deploys)}
          footer={`${deploys.length} deploys`}
        />
      ),
    },
    block('settings-form'),
    {
      label: 'Analytics · devices',
      to: compTo('DashChartCard'),
      node: (
        <DashChartCard title="Devices" subtitle="Sessions by device">
          <div className="flex justify-center py-2">
            <DonutChart
              segments={devices.length > 0 ? devicesToSegments(devices) : [{ value: 1, label: 'No data', color: 'var(--kol-palette-blue)' }]}
              size={120}
              thickness={20}
              centerLabel={totalSessions}
              showLegend
            />
          </div>
        </DashChartCard>
      ),
    },
    preview('TabsRow'),
    {
      label: 'Analytics · traffic mix',
      to: compTo('DashStackedBarCard'),
      node: (
        <DashStackedBarCard
          title="Traffic mix"
          value={totalVisitsMonth}
          data={dailyVisits.slice(-14)}
          footerLeft="Per day"
          footerRight="new / returning / bounced"
        />
      ),
    },
    preview('Badge'),
    {
      label: 'Analytics · avg session',
      to: compTo('DashMetricCard'),
      node: (
        <DashMetricCard
          label="Avg session"
          value={session?.avg}
          delta={session?.delta}
          borderColor="var(--kol-palette-purple)"
        />
      ),
    },
    block('color-tools'),
    {
      label: 'Infra · storage',
      to: compTo('DashAlertCard'),
      node: (
        <DashAlertCard
          label="B2 storage"
          value={b2Data.totalFormatted}
          trend="up"
          trendValue={`${b2Data.totalFiles.toLocaleString()} objects`}
          alerts={(b2Data.buckets || []).slice(0, 3).map((bkt) => ({
            title: bkt.name,
            description: `${bkt.bytesFormatted} · ${(bkt.recentFiles || []).length} recent uploads`,
          }))}
          footer={`${b2Data.bucketCount} buckets`}
        />
      ),
    },
    preview('ViewToggle'),
    {
      label: 'Analytics · top countries',
      to: compTo('DashListCard'),
      node: (
        <DashListCard
          variant="ratings"
          title="Top countries"
          subtitle="By visitors"
          icon="roadmap"
          items={topCountries}
          footer="Geo from headers"
        />
      ),
    },
    block('filter-bar'),
    preview('ColorSwatch'),
    preview('Tag'),
    preview('Stepper'),
  ].filter(Boolean), [
    dailyVisits, visitors, pageviews, session, totalVisitsMonth,
    topPages, topCountries, devices, totalSessions, deploys, b2Data, hasDaily,
  ])
  const more = useMemo(() => {
    const shown = new Set(tiles.map((t) => t.to))
    return COMPONENTS
      .filter((c) => c.preview && (c.preview.Card || ['hug', 'sm', 'md'].includes(c.preview.stage)) && !shown.has(`/components/${c.slug}`))
      .map((c) => ({ label: c.displayName, to: `/components/${c.slug}`, node: <Fit height={false}>{c.preview.Card ? <c.preview.Card /> : <PreviewStage entry={c.preview} />}</Fit> }))
  }, [tiles])

  return (
    <>

      <SectionHero
        height="min-h-[50svh] md:h-[60vh]"
        background="none"
        panelMaxWidth="max-w-none"
        eyebrow={<Tag hash={false} variant="secondary">{`Source-available, v${componentPkg.version}`}</Tag>}
        headline="The design system for KOL tools."
        headlineSize="display-01"
        body="A set of source-available React components — inspectors, color and transparency controls, an icon loader, and an opacity token scale. Installed from npm, rendered live on this page."
        slotClass={{ body: 'max-w-[var(--kol-content-measure)]', actions: 'justify-center' }}
        actions={<>
          <Button tone="accent" iconRight="arrow-right" onClick={() => navigate('/components')}>
            Browse components
          </Button>
          <Button onClick={() => navigate('/modules')}>
            Modules
          </Button>
          <Button onClick={() => navigate('/sets')}>
            Sets
          </Button>
          <Button onClick={() => navigate('/apps')}>
            Apps
          </Button>
          <Button tone="outline" iconLeft="code" href="https://github.com/Tor-Grimsson/kol-ds">
            Source
          </Button>
          <p className="w-full kol-mono-12 text-meta text-center">
            <span className="text-subtle">$</span> npm i @kolkrabbi/kol-component
          </p>
        </>}
        className="text-center max-md:[&>div]:px-0"
      />

      <section className="relative overflow-hidden pb-24">
        <GhostFlank side="left" />
        <GhostFlank side="right" />
        <div ref={wallRef} className="relative z-10 mx-auto max-w-[var(--kol-content-shell)] gap-5 [columns:4_20rem]">
          {tiles.map((t, i) => (
            <Tile
              key={`${t.label}-${i}`}
              label={t.label}
              to={t.to}
              className={revealed ? '' : 'kol-reveal-group'}
              style={revealed ? undefined : { '--kol-reveal-delay': `${(i % 4) * 90}ms` }}
            >
              {t.node}
            </Tile>
          ))}
        </div>
        {Array.from({ length: extra / MORE_BATCH }, (_, b) => (
          <div key={b} className="relative z-10 mx-auto max-w-[var(--kol-content-shell)] gap-5 [columns:4_20rem]">
            {more.slice(b * MORE_BATCH, (b + 1) * MORE_BATCH).map((t) => (
              <Tile key={t.to} label={t.label} to={t.to}>{t.node}</Tile>
            ))}
          </div>
        ))}
        {extra < more.length && (
          <div className="relative z-10 mt-4 flex justify-center">
            <Button onClick={() => setExtra((n) => n + MORE_BATCH)}>Load more</Button>
          </div>
        )}
      </section>
    </>
  )
}
