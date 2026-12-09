/* MARKDOWN BRAND BOOK (FolioBrandBookMode, plan-2026-12-09-folio-tickets-and-leftovers 1.4): a brand book written as
   markdown, drawn with KOL's parts. The blocks are brandBook.js's: a ramp is ColorRamp (SwatchTile over ColorSwatch), a run
   of images is an AssetGrid of Figures, a type table a specimen per row, the rest kol-framework's MarkdownBody as Folio
   reads it. `source` is the body as bodyOf leaves it; every other prop (renderLink, data-family) goes to MarkdownBody. */
import { AssetGrid, ColorRamp, Figure } from '@kolkrabbi/kol-component'
import { MarkdownBody, figureOf } from '@kolkrabbi/kol-framework'
import { brandBlocks } from './brandBook.js'

/* a specimen: the sample set in its face, its values under it */
function Specimen({ sample, className, style, values }) {
  return (
    <div data-brand-specimen className="flex flex-col gap-1">
      <div className={className} style={style}>{sample}</div>
      <div className="kol-ui-help flex flex-wrap gap-3 text-oq-64">{values.filter(Boolean).map((v, n) => <span key={n}>{v}</span>)}</div>
    </div>
  )
}

function Block({ b, rest }) {
  if (b.kind === 'md') return <MarkdownBody variant="docs" source={b.text} {...rest} />
  if (b.kind === 'ramp') return (
    <div data-wide data-brand="ramp">
      <ColorRamp label="" colors={b.stops.map((s) => [s.stop, s.hex])} anchor={b.stops.findIndex((s) => s.anchor)} />
    </div>
  )
  if (b.kind === 'images') return (
    <div data-wide data-brand="images">
      <AssetGrid>
        {b.items.map((it, n) => (
          <div key={n} data-brand-cell className="flex min-w-0 flex-col">
            {it.raw ? <span className="kol-ui-help text-oq-64">{it.raw}</span> : <Figure {...figureOf(it)} />}
          </div>
        ))}
      </AssetGrid>
    </div>
  )
  if (b.kind === 'families') return (
    <div data-wide data-brand="families" className="flex flex-col gap-6">
      {b.rows.map((r) => (
        <Specimen key={r.token} sample={r.cut} className="kol-sans-heading-02"
          style={{ fontFamily: `var(${r.token})`, fontWeight: parseInt(r.weights, 10) || undefined }} values={[r.token, r.role, r.weights]} />
      ))}
    </div>
  )
  if (b.kind === 'scale') return (
    <div data-wide data-brand="scale" className="flex flex-col gap-6">
      {b.rows.map((r) => <Specimen key={r.cls} sample={r.cls} className={r.cls.slice(1)} values={[r.family, r.weight]} />)}
    </div>
  )
  return null
}

export default function MarkdownBrandBook({ source = '', className = '', ...rest }) {
  return (
    <div data-markdown="docs" data-family={rest['data-family']} className={`flex flex-col break-words ${className}`}>
      {brandBlocks(source).map((b, n) => <Block key={n} b={b} rest={rest} />)}
    </div>
  )
}
