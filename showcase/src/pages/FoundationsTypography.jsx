import { createRef } from 'react'
import { Table } from '@kolkrabbi/kol-component'
import { DocHeader, DocSection } from '@kolkrabbi/kol-workshop'
import { usePageMeta } from '@kolkrabbi/kol-shell'
import { relatedDocs } from '../nav/vault.js'
import { LiveValue, LiveClassValue, LiveNodeValue, LiveNodeFace } from '../lib/resolve-css-var.jsx'
import { TYPOGRAPHY_SECTIONS } from '../data/typography.js'

/**
 * FoundationsTypography — the KOL typography reference, ported from the brand
 * app's Reference.jsx. Data lives in src/data/typography.js (verbatim mirror
 * of the brand data file); TYPE_COLUMNS + section rendering are ported
 * faithfully. Sizes and families resolve live from the installed theme CSS —
 * no px values are duplicated here, only token paths.
 */

const TokenName = ({ children }) => (
  <code className="kol-helper-12 text-emphasis">{children}</code>
)

const specimen = (render) => {
  const ref = createRef()
  return { ref, render: () => render(ref) }
}

const SPECIMENS = {
  '.kol-prose-display':    specimen((ref) => <h1 ref={ref} className="kol-prose-display">Sample display</h1>),
  '.kol-prose-display-md': specimen((ref) => <h2 ref={ref} className="kol-prose-display-md">Sample display-md</h2>),
  '.kol-prose-title':      specimen((ref) => <h1 ref={ref} className="kol-prose-title">Sample title</h1>),
  '.kol-prose h1':         specimen((ref) => <div className="kol-prose"><h1 ref={ref}>Sample heading-01</h1></div>),
  '.kol-prose h2':         specimen((ref) => <div className="kol-prose"><h2 ref={ref}>Sample heading-02</h2></div>),
  '.kol-prose h3':         specimen((ref) => <div className="kol-prose"><h3 ref={ref}>Sample heading-03</h3></div>),
  '.kol-prose h4':         specimen((ref) => <div className="kol-prose"><h4 ref={ref}>Sample heading-04</h4></div>),
  '.kol-prose h5':         specimen((ref) => <div className="kol-prose"><h5 ref={ref}>Sample heading-05</h5></div>),
  '.kol-prose h6':         specimen((ref) => <div className="kol-prose"><h6 ref={ref}>Sample heading-06</h6></div>),
  '.kol-prose-lede':       specimen((ref) => <p ref={ref} className="kol-prose-lede">Sample lede</p>),
  '.kol-prose-tagline':    specimen((ref) => <p ref={ref} className="kol-prose-tagline">Sample tagline</p>),
  '.kol-prose p':          specimen((ref) => <div className="kol-prose"><p ref={ref}>Sample body copy</p></div>),
  '.kol-prose blockquote p':    specimen((ref) => <div className="kol-prose"><blockquote><p ref={ref}>Sample quote</p></blockquote></div>),
  '.kol-prose blockquote cite': specimen((ref) => <div className="kol-prose"><blockquote><cite ref={ref}>Sample cite</cite></blockquote></div>),
  '.kol-prose-label':      specimen((ref) => <p ref={ref} className="kol-prose-label">Sample label</p>),
  '.kol-prose code':       specimen((ref) => <div className="kol-prose"><p><code ref={ref}>Sample code</code></p></div>),
  '.kol-prose pre':        specimen((ref) => <div className="kol-prose"><pre ref={ref}><code>Sample code block</code></pre></div>),
  '.kol-prose ul li':      specimen((ref) => <div className="kol-prose"><ul><li ref={ref}>Sample list item</li></ul></div>),
}

/** Cell factory — a live computed value off the row's specimen node. */
const liveCell = (prop) => (r) =>
  SPECIMENS[r.class] ? <LiveNodeValue nodeRef={SPECIMENS[r.class].ref} prop={prop} /> : '—'

const TYPE_COLUMNS = {
  family: [
    { accessor: 'token', header: 'Token', render: (r) => <TokenName>{r.token}</TokenName> },
    { accessor: 'role',  header: 'Role' },
    { accessor: 'cut',   header: 'Cut (live)', render: (r) => <span><LiveValue token={r.token} /></span> },
  ],
  sans: [
    { accessor: 'cls',    header: 'Class',  render: (r) => <TokenName>{r.cls}</TokenName> },
    { accessor: 'sample', header: 'Sample',
      render: (r) => <span className={r.cls.replace(/^\./, '')}>Sample {r.cls.split('-').slice(-2).join('-')}</span> },
    { accessor: 'size',   header: 'Size (live)',   render: (r) => <LiveClassValue cls={r.cls} prop="font-size" /> },
    { accessor: 'weight', header: 'Weight (live)', render: (r) => <LiveClassValue cls={r.cls} prop="font-weight" /> },
    { accessor: 'lh',     header: 'LH (live)',     render: (r) => <LiveClassValue cls={r.cls} prop="line-height" /> },
    { accessor: 'ls',     header: 'LS (live)',     render: (r) => <LiveClassValue cls={r.cls} prop="letter-spacing" /> },
    { accessor: 'cut',    header: 'Cut' },
  ],
  prose: [
    { accessor: 'role',   header: 'Role' },
    { accessor: 'class',  header: 'Class',  render: (r) => <TokenName>{r.class}</TokenName> },
    { accessor: 'sample', header: 'Sample',
      render: (r) => SPECIMENS[r.class] ? <span data-toc-skip>{SPECIMENS[r.class].render()}</span> : '—' },
    { accessor: 'face',   header: 'Face (live)',
      render: (r) => SPECIMENS[r.class] ? <LiveNodeFace nodeRef={SPECIMENS[r.class].ref} /> : '—' },
    { accessor: 'cut',    header: 'Cut (spec)' },
    { accessor: 'weight', header: 'Weight (live / spec)',
      render: (r) => SPECIMENS[r.class]
        ? <span><LiveNodeValue nodeRef={SPECIMENS[r.class].ref} prop="font-weight" /> / {r.weight}</span>
        : String(r.weight) },
    { accessor: 'size', header: 'Size (live)', render: liveCell('font-size') },
    { accessor: 'lh',   header: 'LH (live)',   render: liveCell('line-height') },
    { accessor: 'ls',   header: 'LS (live)',   render: liveCell('letter-spacing') },
  ],
  mono: [
    { accessor: 'cls',    header: 'Class',  render: (r) => <TokenName>{r.cls}</TokenName> },
    { accessor: 'sample', header: 'Sample',
      render: (r) => <span className={r.cls.replace(/^\./, '')}>{r.cls.replace(/^\./, '')}</span> },
    { accessor: 'size',   header: 'Size (live)',   render: (r) => <LiveClassValue cls={r.cls} prop="font-size" /> },
    { accessor: 'weight', header: 'Weight (live)', render: (r) => <LiveClassValue cls={r.cls} prop="font-weight" /> },
    { accessor: 'lh',     header: 'LH (live)',     render: (r) => <LiveClassValue cls={r.cls} prop="line-height" /> },
    { accessor: 'ls',     header: 'LS (live)',     render: (r) => <LiveClassValue cls={r.cls} prop="letter-spacing" /> },
  ],
  descriptors: [
    { accessor: 'name',   header: 'Name',   render: (r) => <TokenName>.text-{r.name}</TokenName> },
    { accessor: 'pct',    header: '%',      render: (r) => `${r.pct}%` },
    { accessor: 'sample', header: 'Sample',
      render: (r) => <span className={`text-${r.name}`} style={{ fontFamily: 'var(--kol-font-family-mono)' }}>The quick brown fox</span> },
    { accessor: 'token',  header: 'Token',  render: (r) => <TokenName>{r.token}</TokenName> },
    { accessor: 'role',   header: 'Use' },
  ],
  cuts: [
    { accessor: 'family',  header: 'Family',  render: (r) => <TokenName>{r.family}</TokenName> },
    { accessor: 'weights', header: 'Weights' },
    { accessor: 'use',     header: 'Use' },
  ],
}

function SystemSection({ section, columnsDict }) {
  return (
    <DocSection id={section.id} title={section.title} lede={section.intro}>
      {section.reasoning && (
        <div className="kol-prose max-w-[var(--kol-content-measure)]">
          <p className="text-meta">{section.reasoning}</p>
        </div>
      )}
      {section.tables.map((t, i) => (
        <Table
          key={`${section.id}-${i}`}
          caption={t.caption}
          columns={typeof t.columns === 'string' ? columnsDict[t.columns] : t.columns}
          rows={t.rows}
          variant="simple"
        />
      ))}
    </DocSection>
  )
}

const RELATED = relatedDocs(['01-foundations/03-typography.md', '01-foundations/12-typography-lookup.md'])

export default function FoundationsTypography() {
  usePageMeta({ tags: [], related: RELATED })
  return (
    <>
      <DocHeader
        eyebrow="KOL · Foundations"
        title="Typography"
        lede="Three sans cuts and one mono: family tokens, sans atomic classes, the .kol-prose container, the two mono scales, the reading-hierarchy descriptors, and every cut loaded. Sizes and families resolve live from the theme CSS — no px values are duplicated here, only token paths."
      />

      {TYPOGRAPHY_SECTIONS.map((section) => (
        <SystemSection key={section.id} section={section} columnsDict={TYPE_COLUMNS} />
      ))}
    </>
  )
}
