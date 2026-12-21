import { useEffect, useState } from 'react'
import { Table } from '@kolkrabbi/kol-component'
import { DocHeader, DocSection } from '@kolkrabbi/kol-workshop'
import { usePageMeta } from '@kolkrabbi/kol-shell'
import { relatedDocs } from '../nav/vault.js'
import { resolveCssVar, resolveTokenThemed } from '../lib/resolve-css-var.jsx'
import { THEME_COLORS_SECTIONS, UI_COLORS_SECTIONS } from '../data/color.js'

/**
 * FoundationsColor — the KOL color token reference, ported from the brand
 * app's Reference.jsx. Data lives in src/data/color.js (verbatim mirror of
 * the brand data file); table rendering + column factories are ported
 * faithfully. Hex values resolve live from the installed theme CSS.
 */

const Chip = ({ value }) => (
  <span
    className="inline-block w-6 h-6 rounded-sm border border-fg-08 align-middle"
    style={{ background: value }}
  />
)

const TokenName = ({ children }) => (
  <code className="kol-helper-12 text-emphasis">{children}</code>
)

/** LiveHex — reads the resolved hex of a CSS custom property. Single source of
 *  truth: kol-color.css. Edit a token there, this column updates on next render. */
function LiveHex({ token }) {
  const [hex, setHex] = useState('')
  useEffect(() => { setHex(resolveCssVar(token)) }, [token])
  return <TokenName>{hex}</TokenName>
}

/** ThemedHex — one theme's declared value for a token, read from the loaded
 *  theme CSS via CSSOM (resolveTokenThemed). Chip + literal, no copied hex. */
function ThemedHex({ token, theme, chip = true }) {
  const [value, setValue] = useState('')
  useEffect(() => { setValue(resolveTokenThemed(token)[theme] || '') }, [token, theme])
  if (!chip) return <TokenName>{value}</TokenName>
  return (
    <span className="inline-flex items-center gap-2">
      <Chip value={value} />
      <TokenName>{value}</TokenName>
    </span>
  )
}

const COLOR_COLUMNS = {
  alias: [
    { accessor: 'token',      header: 'Token',       render: (r) => <TokenName>{r.token}</TokenName> },
    { accessor: 'swatch',     header: 'Swatch',      render: (r) => <Chip value={`var(${r.token})`} /> },
    { accessor: 'resolvesTo', header: 'Resolves to', render: (r) => <TokenName>{r.resolvesTo}</TokenName> },
    { accessor: 'use',        header: 'Use' },
  ],
  ramp: [
    { accessor: 'token',  header: 'Token',  style: { width: 220 }, render: (r) => <TokenName>{r.token}</TokenName> },
    { accessor: 'swatch', header: 'Swatch', style: { width: 80 },  render: (r) => <Chip value={`var(${r.token})`} /> },
    { accessor: 'hex',    header: 'Hex',    style: { width: 120 }, render: (r) => <LiveHex token={r.token} /> },
    { accessor: 'note',   header: 'Note' },
  ],
  surface: [
    { accessor: 'token', header: 'Token', render: (r) => <TokenName>{r.token}</TokenName> },
    { accessor: 'light', header: 'Light (live)', render: (r) => <ThemedHex token={r.token} theme="light" /> },
    { accessor: 'dark',  header: 'Dark (live)',  render: (r) => <ThemedHex token={r.token} theme="dark" /> },
    { accessor: 'use',   header: 'Use' },
  ],
  state: [
    { accessor: 'state',  header: 'State',  render: (r) => <TokenName>{r.state}</TokenName> },
    { accessor: 'sample', header: 'Sample', render: (r) => (
      <span style={{ color: `var(${r.token})`, fontWeight: 600 }}>{r.sample}</span>
    ) },
    { accessor: 'token',  header: 'Token',  render: (r) => <TokenName>{r.token}</TokenName> },
    { accessor: 'dark',   header: 'Dark (live)',  render: (r) => <ThemedHex token={r.token} theme="dark" chip={false} /> },
    { accessor: 'light',  header: 'Light (live)', render: (r) => <ThemedHex token={r.token} theme="light" chip={false} /> },
    { accessor: 'use',    header: 'Use' },
  ],
  'fg-primitives': [
    { accessor: 'token',   header: 'Token',           render: (r) => <TokenName>{r.token}</TokenName> },
    { accessor: 'swatch',  header: 'Swatch',          render: (r) => <Chip value={`var(${r.token})`} /> },
    { accessor: 'utility', header: 'Utility classes', render: (r) => <code className="kol-helper-12 text-meta">{r.utility}</code> },
    { accessor: 'use',     header: 'Use' },
  ],
  'fg-families': [
    { accessor: 'property', header: 'Family',        render: (r) => <TokenName>.{r.property}</TokenName> },
    { accessor: 'example',  header: 'Example',       render: (r) => <TokenName>.{r.example}</TokenName> },
    { accessor: 'hover',    header: 'Hover variant', render: (r) => r.hover === '—' ? <span className="text-subtle">—</span> : <TokenName>.{r.hover}</TokenName> },
    { accessor: 'use',      header: 'Use' },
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

const RELATED = relatedDocs(['01-foundations/02-color.md', '01-foundations/11-color-lookup.md', '01-foundations/10-opacity.md'])

export default function FoundationsColor() {
  usePageMeta({ tags: [], related: RELATED })
  return (
    <>
      <DocHeader
        eyebrow="KOL · Foundations"
        title="Color"
        lede="Two layers: the theme's accent and base colours, and UI chrome (surface, state, absolute and fg-* opacity). Hex values resolve live from kol-color.css and kol-color-bases.css — edit a token there, this page updates on next render."
      />

      {THEME_COLORS_SECTIONS.map((section) => (
        <SystemSection key={section.id} section={section} columnsDict={COLOR_COLUMNS} />
      ))}

      <DocSection id="ui-roles" title="UI roles" lede="What a component's ground or line names. Each skin supplies the value, so switch the skin and the swatches follow.">
        <div className="flex flex-wrap gap-4">
          {['bg-ui-field', 'bg-ui-field-hover', 'bg-ui-field-strong', 'bg-ui-field-deep', 'border-ui-line', 'border-ui-line-strong'].map((cls) => (
            <div key={cls} className="flex flex-col gap-2">
              <div className={`h-16 w-32 rounded-[var(--kol-radius-4)] ${cls.startsWith('border') ? `border ${cls}` : cls}`} />
              <TokenName>{cls}</TokenName>
            </div>
          ))}
        </div>
      </DocSection>

      {UI_COLORS_SECTIONS.map((section) => (
        <SystemSection key={section.id} section={section} columnsDict={COLOR_COLUMNS} />
      ))}
    </>
  )
}
