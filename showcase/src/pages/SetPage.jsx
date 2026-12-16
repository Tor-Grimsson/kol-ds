import { Link, useParams } from 'react-router-dom'
import { DocHeader, DocSection, DocsFrontmatter } from '@kolkrabbi/kol-workshop'
import { Accordion, AccordionPanel, CodeBlock } from '@kolkrabbi/kol-component'
import BlockViewer from '../lib/BlockViewer.jsx'
import { SETS, getSet, SET_CATEGORY_LABELS } from '../lib/sets-registry.js'
import { getComponentBySlug, slugify, CATEGORY_ORDER, CATEGORY_LABELS } from '../nav/registry.js'

/**
 * SetPage — a set shown as a set: the family working together first, in BlockViewer on
 * `/sets/preview/:slug` with its device breakpoints (ruled 2026-12-15), then what it holds, grouped
 * by tier in one closed fold, then its source and its frontmatter.
 */
const linkCls = 'kol-table-token hover:text-emphasis'
const omit = (obj = {}, keys) => Object.fromEntries(Object.entries(obj).filter(([k]) => !keys.includes(k)))

function membersByTier(entry) {
  const comps = (entry.composition?.kol ?? [])
    .map((name) => getComponentBySlug(slugify(name)))
    .filter(Boolean)
  return CATEGORY_ORDER
    .map((tier) => [tier, comps.filter((c) => c.category === tier).sort((a, b) => a.displayName.localeCompare(b.displayName))])
    .filter(([, list]) => list.length)
}

export default function SetPage() {
  const { slug } = useParams()
  const entry = getSet(slug)
  if (!entry) {
    return (
      <>
        <DocHeader eyebrow="Sets" title="Not found" lede={`No set named “${slug}”.`} />
        <Link to="/sets" className="kol-mono-14 text-meta hover:text-emphasis">← All sets</Link>
      </>
    )
  }
  const tiers = membersByTier(entry)
  const local = Object.entries(entry.composition?.local ?? {})
  const total = tiers.reduce((n, [, l]) => n + l.length, 0)
  const i = SETS.findIndex((s) => s.key === entry.key)
  const prev = SETS[i - 1]
  const next = SETS[i + 1]

  return (
    <div className="flex flex-col gap-10 pb-24">
      <DocHeader eyebrow={`Sets · ${SET_CATEGORY_LABELS[entry.category] ?? entry.category}`} title={entry.title} lede={entry.description} />

      <DocSection id="in-use" title="In use">
        <BlockViewer entry={entry} previewBase="/sets/preview" srcDir="sets" />
      </DocSection>

      <DocSection id="members" title="The set">
        <Accordion>
          <AccordionPanel title={`${total} components from the design system${local.length ? ', and the parts built for this set' : ''}.`}>
            <div className="grid gap-8" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(12rem, 1fr))' }}>
              {tiers.map(([tier, list]) => (
                <div key={tier} className="flex flex-col gap-3">
                  <p className="kol-doc-eyebrow">{CATEGORY_LABELS[tier] ?? tier} · {list.length}</p>
                  <div className="flex flex-wrap gap-2">
                    {list.map((c) => <Link key={c.slug} to={`/components/${c.slug}`} className={linkCls}>{c.displayName}</Link>)}
                  </div>
                </div>
              ))}
              {local.map(([area, names]) => (
                <div key={area} className="flex flex-col gap-3">
                  <p className="kol-doc-eyebrow">Built for this set · {names.length}</p>
                  <div className="flex flex-wrap gap-2">
                    {names.map((n) => <span key={n} className="kol-table-token">{n}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </AccordionPanel>
        </Accordion>
      </DocSection>

      <DocSection id="source" title="Source">
        <div className="max-w-[var(--kol-content-panel)]">
          <CodeBlock code={entry.source} language="jsx" filename={`showcase/src/sets/${entry.key}.jsx`} />
        </div>
      </DocSection>

      <DocsFrontmatter metadata={omit(entry.meta, ['title', 'description'])} />

      <div className="flex items-center justify-between border-t border-fg-08 pt-6">
        {prev ? <Link to={`/sets/${prev.key}`} className="kol-mono-12 text-meta hover:text-emphasis">← {prev.title}</Link> : <span />}
        {next ? <Link to={`/sets/${next.key}`} className="kol-mono-12 text-meta hover:text-emphasis">{next.title} →</Link> : <span />}
      </div>
    </div>
  )
}
