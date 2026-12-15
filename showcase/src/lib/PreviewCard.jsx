import { useLayoutEffect, useRef, useState } from 'react'
import { Button, CodeBlock, Input, MultiSelect, TabChips } from '@kolkrabbi/kol-component'
import PreviewStage from './PreviewStage.jsx'

/**
 * PreviewCard — THE Preview/Code card. One chrome, every surface.
 *
 * This existed alongside `BlockViewer`, which reimplemented the same idea and
 * diverged on seven axes: 960 vs 1574px, radius 4 vs 8, `--kol-oq-08` vs
 * `border-fg-12`, authored `Preview`/`Code` vs lowercase strings CSS-capitalised,
 * `CodeBlock` vs a bespoke `<pre>`, and a toolbar the other didn't have. Two
 * cards, two answers to every question. They are now one component: this file
 * owns the frame, the seam, the radius, the tab bar and the code tab, and the
 * BODY is pluggable — a live preview here, a device-resizable iframe in blocks.
 *
 * The width cap is a PROP, not a fork. Component pages cap at `panel`; blocks
 * and sets cap at `shell`, because page-level compositions are shell-wide by
 * nature — the distinction this file's old comment already drew ("truly
 * shell-wide apparatus lives in Blocks/Sets, not on component pages"). Both
 * read the same scale; neither improvises a pixel value.
 *
 * min-h floor is 10rem: the old 20rem stage read as a void around one-row previews.
 */
const TABS = [
  { key: 'preview', label: 'Preview' },
  { key: 'code', label: 'Code' },
]

const CHROME = {
  figure: 'kol-doc-figure',
  flush: '',
}

const CAPS = {
  panel: 'max-w-[var(--kol-content-panel)]',
  shell: 'max-w-[var(--kol-content-shell)]',
}

/** Vertical hairline between toolbar groups. */
export const ToolbarDivider = () => (
  <span className="mx-1 h-4 w-px shrink-0 bg-oq-08" aria-hidden="true" />
)

const RAMP = ['xs', 'sm', 'md', 'lg', 'xl']
const byRamp = (list) => (list.every((v) => RAMP.includes(v)) ? [...list].sort((a, b) => RAMP.indexOf(a) - RAMP.indexOf(b)) : list)

const capitalise = (v) => (typeof v === 'string' && v ? v[0].toUpperCase() + v.slice(1) : v)

const HEX = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i
const GROUNDS = { sunken: 'bg-surface-sunken', primary: 'bg-surface-primary', secondary: 'bg-surface-secondary' }
const GROUND_LABELS = { sunken: 'Sunken bg', primary: 'Primary bg', secondary: 'Secondary bg' }
const GROUND_KEY = 'kol-showcase-preview-ground'
const readGround = () => { try { const v = localStorage.getItem(GROUND_KEY); return GROUNDS[v] || HEX.test(v ?? '') ? v : 'primary' } catch { return 'primary' } }

export default function PreviewCard({
  entry,
  minH = 'min-h-[10rem]',
  cap = 'panel',
  tabs = TABS,
  renderTab,
  chrome = 'figure',
  tabsLabel = 'View',
  description,
  actions,
  renderBody,
  children,
}) {
  const [tab, setTab] = useState(tabs[0]?.key ?? 'preview')
  const variants = entry?.variants ?? null
  const [variant, setVariant] = useState(variants?.[0] ?? null)
  const tones = entry?.tones ?? null
  const [tone, setTone] = useState(tones?.[0] ?? null)
  const sizes = entry?.sizes ?? null
  const [size, setSize] = useState(sizes?.[0] ?? null)
  const [ground, setGroundState] = useState(readGround)
  const setGround = (v) => { setGroundState(v); try { localStorage.setItem(GROUND_KEY, v) } catch {   } }
  const aligns = entry?.aligns ?? null
  const [align, setAlign] = useState(aligns?.[0] ?? null)
  const states = entry?.states ?? null
  const [state, setState] = useState(states?.[0] ?? null)
  const [typed, setTyped] = useState(() => (HEX.test(ground) ? ground : ''))
  const typeGround = (v) => {
    const hex = v && !v.startsWith('#') ? `#${v}` : v
    setTyped(hex)
    if (HEX.test(hex)) setGround(hex)
  }
  const looks = Object.entries((typeof entry?.props === 'function' ? entry.props(variant) : entry?.props) ?? {}).filter(([, options]) => options)
  const [picked, setPicked] = useState({})
  const look = Object.fromEntries(looks.map(([key, options]) => [key, options.includes(picked[key]) ? picked[key] : options[0]]))
  const knobs = { variant, tone, size, align, state, look }
  const Examples = entry?.examples ?? null
  const [all, setAll] = useState(false)
  const probe = useRef(null)
  const [hasMore, setHasMore] = useState(true)
  useLayoutEffect(() => { if (probe.current) setHasMore(!!probe.current.firstElementChild?.childElementCount) })
  const axes = [
    { id: 'variant', label: 'Variant', options: variants, value: variant, set: setVariant },
    { id: 'tone', label: 'Tone', options: tones, value: tone, set: setTone },
    { id: 'size', label: 'Size', options: sizes && byRamp(sizes), value: size, set: setSize },
    { id: 'align', label: 'Align', options: aligns, value: align, set: setAlign },
    { id: 'state', label: 'State', options: states, value: state, set: setState },
    ...looks.map(([key, options]) => ({ id: key, label: capitalise(key), options, value: look[key], set: (v) => setPicked((p) => ({ ...p, [key]: v })) })),
    { id: 'ground', label: 'Background', options: !renderTab && !renderBody && !entry?.frame ? Object.keys(GROUNDS) : null, labels: GROUND_LABELS, value: ground, set: (v) => { setGround(v); setTyped('') } },
  ].filter((a) => a.options?.length > 1)

  return (
    <div className={`${CHROME[chrome] ?? CHROME.figure} ${CAPS[cap] ?? CAPS.panel}`.trim()}>
      <div className="flex items-center gap-2 border-b border-oq-08 px-3 py-2.5">
        <TabChips tabs={tabs.map((t) => ({ id: t.key, label: t.label }))} value={tab} onChange={setTab} ariaLabel={tabsLabel} />
        {description && (
          <>
            <ToolbarDivider />
            <span className="kol-mono-12 min-w-0 truncate text-meta">{description}</span>
          </>
        )}
        <div className="ml-auto flex items-center gap-2">
          {tab === 'preview' && axes.length > 0 && (
            <MultiSelect
              size="sm"
              groups={axes.map((a) => ({ id: a.id, label: a.label, options: a.options.map((v) => ({ value: v, label: a.labels?.[v] ?? capitalise(v) })) }))}
              value={Object.fromEntries(axes.map((a) => [a.id, a.value]))}
              onChange={(id, v) => axes.find((a) => a.id === id)?.set(v)}
            />
          )}
          {tab === 'preview' && axes.some((a) => a.id === 'ground') && (
            <Input size="sm" className="w-20" placeholder="#" aria-label="Background colour" value={typed} onChange={(e) => typeGround(e.target.value.trim())} />
          )}
          {tab === 'preview' && Examples && (hasMore || all) && (
            <Button size="sm" tone="ghost" pressed={all} onClick={() => setAll((v) => !v)}>Show all</Button>
          )}
          {actions && <div className="flex items-center gap-1">{actions(tab)}</div>}
        </div>
      </div>

      {renderTab ? (
        renderTab(tab)
      ) : renderBody ? (
        <div className={tab === 'preview' ? 'block' : 'hidden'}>{renderBody()}</div>
      ) : entry?.frame ? (
        tab === 'preview' && (
          <iframe title={`${entry.name} preview`} src={`/components/preview/${entry.name}${variant ? `?variant=${variant}` : ''}`} className="block w-full border-0 bg-surface-primary" style={{ height: typeof entry.frame === 'number' ? entry.frame : 560 }} />
        )
      ) : (
        tab === 'preview' && (
          <div className={`flex ${minH} items-center justify-center ${GROUNDS[ground] ?? ''} p-10`} style={GROUNDS[ground] ? undefined : { backgroundColor: ground }}>
            {entry?.Component ? (
              all && Examples && entry.showAll === 'replace' ? (
                <PreviewStage entry={{ ...entry, Component: Examples }} {...knobs} />
              ) : all && Examples ? (
                <div className="flex w-full flex-col items-center gap-10">
                  <PreviewStage entry={entry} {...knobs} />
                  <PreviewStage entry={{ ...entry, Component: Examples }} {...knobs} />
                </div>
              ) : <PreviewStage entry={entry} {...knobs} />
            ) : children || (
              <span className="kol-mono-12 text-meta">no live preview — see usage below</span>
            )}
          </div>
        )
      )}

      {Examples && !all && tab === 'preview' && (
        <div ref={probe} hidden aria-hidden="true">
          <PreviewStage entry={{ ...entry, Component: Examples }} {...knobs} />
        </div>
      )}

      {tab === 'code' && (
        <CodeBlock bare code={entry?.source || '// no source'} language="jsx" />
      )}
    </div>
  )
}
