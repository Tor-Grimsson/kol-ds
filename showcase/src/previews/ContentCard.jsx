import { useState } from 'react'
import { ActionButton, Button, ContentCard } from '@kolkrabbi/kol-component'

export const frame = 400
const bg = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900"><rect width="1600" height="900" fill="#6b7280"/></svg>')
const img = <img src={bg} alt="" />

export const stage = 'full'

function CatalogExpand() {
  const [open, setOpen] = useState(true)
  return (
    <div className="grid w-full grid-cols-4 gap-4">
      <ContentCard
        variant="catalog"
        title="Empty 7U"
        detail="7U — power, perf, patch"
        expanded={open}
        onClick={() => setOpen((v) => !v)}
        expandedContent={
          <>
            <div className="flex flex-col gap-2">
              <p className="kol-mono-14 text-emphasis">Empty 7U</p>
              <p className="kol-mono-12 text-body">Seven units, power, performance and patch panels left open — the rack you start from.</p>
            </div>
            <Button size="xs" onClick={(e) => e.stopPropagation()}>Use preset</Button>
          </>
        }
      />
      <ContentCard variant="catalog" title="Studio 12U" detail="12U — full desk" />
      <ContentCard variant="catalog" title="Live 4U" detail="4U — stage" />
    </div>
  )
}

function CatalogFlip() {
  const [on, setOn] = useState(false)
  return <ContentCard variant="catalog" flip title="Poster 04" detail="A2 · click to turn" selected={on} onClick={() => setOn((v) => !v)} media={img} />
}

const S = {
  kicker: 'Field notes',
  title: 'Kolkrabbi Identity',
  body: 'Why two ways to say one thing diverge.',
  date: '15 Aug 2026',
  size: '2.4 MB',
}

const stop = (e) => { e.preventDefault(); e.stopPropagation() }
const slide = (title, i) => (
  <ContentCard
    key={title}
    variant="slide"
    title={title}
    date={S.date}
    size={S.size}
    meta={`${12 + i} slides`}
    media={img}
    control={<ActionButton chrome="media" icon="download" confirmIcon="check" label="Download" confirmLabel="Downloaded" onAction={() => {}} />}
    actions={
      <div className="flex h-full flex-col items-center justify-between" onClick={stop}>
        <ActionButton chrome="inline" size="xs" icon="star" confirmIcon="star-solid" label="Favourite" toggle onAction={() => {}} />
        <ActionButton chrome="inline" size="xs" icon="trash" confirmIcon="check" label="Delete" confirmLabel="Deleted" onAction={() => {}} />
      </div>
    }
  />
)

export const variants = ['file', 'catalog', 'slide', 'article', 'showcase', 'canvas', 'record', 'folio']

export const states = ['specimens', 'no cover', 'corner controls', 'fit', 'ratio', 'fade', 'back']

const showcaseCard = <ContentCard variant="showcase" pad="sm" title={S.title} body={S.body} meta={S.date} media={img} />
const canvasCard = <ContentCard variant="showcase" layout="canvas" title="Right Grotesk" body="6 styles" date="2024" href="#" onNavigate={(e) => e.preventDefault()} media={<div className="flex h-full w-full items-center justify-center kol-sans-display-01">Ðð</div>} reveal={<p className="text-auto-inverse kol-sans-heading-03 text-center">The quick brown fox jumps over the lazy dog</p>} />

const grid = 'grid w-full grid-cols-3 items-start gap-4'
const kind = (v) => (v === 'canvas' ? { variant: 'showcase', layout: 'canvas' } : { variant: v })
const caption = (t) => <span className="kol-mono-12 text-meta">{t}</span>

function PickedRecord() {
  const [on, setOn] = useState(true)
  const [starred, setStarred] = useState(false)
  return <ContentCard file={{ id: 'b', name: 'Composition 02', modified: Date.now() - 26 * 36e5, size: '12 chapters', starred }} ratio="5 / 7" selected={on} onSelect={() => setOn((v) => !v)} onOpen={() => {}} onStar={() => setStarred((v) => !v)} />
}

function Specimens({ variant }) {
  if (variant === 'file') return (
    <div className={grid}>
      <ContentCard variant="file" title={S.title} date={S.date} size={S.size} />
      <ContentCard variant="file" selected title={S.title} date={S.date} size={S.size} />
      <ContentCard variant="file" bg="var(--kol-oq-48)" title={S.title} date={S.date} size={S.size} />
      <ContentCard variant="file" tone="primary" onClick={() => {}} title={S.title} date={S.date} size={S.size} />
      <ContentCard variant="file" tone="sunken" onClick={() => {}} title={S.title} date={S.date} size={S.size} />
      <ContentCard variant="file" title="Morph W 1791484577796 - a name far longer than the card" date={S.date} size={S.size}
        actions={<div className="flex flex-col justify-between"><ActionButton chrome="inline" size="xs" icon="settings" label="Settings" onAction={() => {}} /><ActionButton chrome="inline" size="xs" icon="trash" label="Delete" onAction={() => {}} /></div>} />
    </div>
  )
  if (variant === 'catalog') return (
    <div className="flex w-full flex-col gap-8">
      <div className={grid}>
        <ContentCard variant="catalog" title={S.title} detail={S.body} actions={<span className="kol-helper-10 text-meta" data-card-action>INSERT ●</span>} />
        <CatalogFlip />
      </div>
      <CatalogExpand />
    </div>
  )
  if (variant === 'slide') return <div className={grid}>{['Kolkrabbi Identity', 'Brand Review', 'Q4 Plan'].map(slide)}</div>
  if (variant === 'article') return (
    <div className="flex w-full flex-col gap-8">
      <ContentCard variant="article" hero label="Featured" meta={['15 Aug 2026', '5 min read']} kicker={S.kicker} title={S.title} body={S.body} tags={['design-system', 'type']} media={img} href="#" onNavigate={(e) => e.preventDefault()} />
      <div className={grid}>
        <ContentCard variant="article" title={S.title} kicker={S.kicker} body={S.body} date={S.date} size={S.size} tags={['design-system', 'type']} titleClass="kol-sans-display-03 uppercase truncate" href="#" onNavigate={(e) => e.preventDefault()} />
        <ContentCard variant="article" bg="var(--kol-fg-04)" title={S.title} kicker={S.kicker} media={img} />
        <ContentCard variant="article" text="meta" kickerClass="kol-sans-body-01" title={S.title} kicker={S.kicker} body={S.body} date={S.date} />
      </div>
    </div>
  )
  if (variant === 'showcase') return <div className={grid}>{showcaseCard}</div>
  return (
    <div className={grid}>
      {canvasCard}
    </div>
  )
}

const TEXT = { title: S.title, date: S.date, size: S.size }
const cellsOf = (state) =>
    state === 'no cover' ? [
      ['media={false} · no cover', { media: false }],
      ['media omitted · placeholder', {}],
      ['media · a cover', { media: img }],
    ]
    : state === 'corner controls' ? [
      ['control · top-right', { media: img, control: <ActionButton chrome="media" icon="download" confirmIcon="check" label="Download" confirmLabel="Downloaded" onAction={() => {}} /> }],
      ['controlStart · top-left', { media: img, controlStart: <ActionButton chrome="media" icon="check" label="Select" toggle onAction={() => {}} /> }],
      ['both', { media: img, control: <ActionButton chrome="media" icon="download" confirmIcon="check" label="Download" onAction={() => {}} />, controlStart: <ActionButton chrome="media" icon="check" label="Select" toggle onAction={() => {}} /> }],
    ]
    : state === 'fit' ? ['cover', 'natural', 'compact'].map((f) => [`fit="${f}"`, { media: <img src={TALL} alt="" />, fit: f }])
    : state === 'ratio' ? ['1 / 1', '4 / 5', '16 / 9'].map((r) => [`ratio="${r}"`, { media: img, ratio: r }])
    : state === 'back' ? ['flip-image', 'flip-card', 'hover'].map((m) => [`back · backReveal="${m}"`, { media: img, back: TALL, backReveal: m, onClick: () => {} }])
    : [['fade · cover fades in', { media: img, fade: true }], ['no fade', { media: img }]]

function FirstState({ variant, state }) {
  return <ContentCard {...kind(variant)} {...TEXT} {...cellsOf(state)[0][1]} />
}

function PropState({ variant, state }) {
  return (
    <div className={grid}>
      {cellsOf(state).map(([label, props]) => (
        <div key={label} className="flex flex-col gap-2">
          {caption(label)}
          <ContentCard {...kind(variant)} {...TEXT} {...props} />
        </div>
      ))}
    </div>
  )
}
const TALL = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="1000"><rect width="600" height="1000" fill="#6b7280"/><circle cx="300" cy="500" r="240" fill="#9ca3af"/></svg>')

const one = (node) => <div className="mx-auto w-full max-w-xs">{node}</div>
export default function ContentCardPreview({ variant = 'file', state = 'specimens' }) {
  if (state !== 'specimens' && variant !== 'folio' && variant !== 'record') return one(<FirstState variant={variant} state={state} />)
  if (variant === 'folio') return <div className="w-[198px]"><ContentCard variant="book" href="#" media={<div className="aspect-[201/282] w-full" style={{ background: '#a9c3d9' }} />} title="The Waves" meta="Virginia Woolf" label="Fiction" /></div>
  if (variant === 'record') return <div className="w-[356px]"><ContentCard file={{ id: 'a', name: 'Composition 01', modified: Date.now() - 2 * 36e5, size: '1.2 MB', mark: { icon: 'desktop', label: 'Editor' } }} onDownload={() => {}} onSettings={() => {}} onRemove={() => {}} /></div>
  if (variant === 'file') return one(<ContentCard variant="file" title={S.title} date={S.date} size={S.size} />)
  if (variant === 'catalog') return one(<ContentCard variant="catalog" title={S.title} detail={S.body} />)
  if (variant === 'slide') return one(slide('Kolkrabbi Identity', 0))
  if (variant === 'article') return one(<ContentCard variant="article" title={S.title} kicker={S.kicker} body={S.body} date={S.date} size={S.size} media={img} href="#" onNavigate={(e) => e.preventDefault()} />)
  return one(variant === 'canvas' ? canvasCard : showcaseCard)
}

export function examples({ variant = 'file', state = 'specimens' }) {
  if (variant === 'folio') return <div className="flex w-[420px] gap-6">{['The Waves', 'A Room of One’s Own'].map((t, i) => <ContentCard key={t} variant="book" href="#" media={<div className="aspect-[201/282] w-full" style={{ background: ['#a9c3d9', '#d9806b'][i] }} />} title={t} meta="Virginia Woolf" label="Fiction" />)}</div>
  if (variant === 'record') return <div className="flex items-start gap-4"><div className="w-[356px]"><ContentCard file={{ id: 'a', name: 'Composition 01', modified: Date.now() - 2 * 36e5, size: '1.2 MB', mark: { icon: 'desktop', label: 'Editor' } }} onDownload={() => {}} onSettings={() => {}} onRemove={() => {}} /></div><div className="w-[240px]"><PickedRecord /></div></div>
  if (state === 'specimens' && (variant === 'showcase' || variant === 'canvas')) return null
  return state === 'specimens' ? <Specimens variant={variant} /> : <PropState variant={variant} state={state} />
}
