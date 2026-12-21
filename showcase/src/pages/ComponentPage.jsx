import { useParams, Navigate } from 'react-router-dom'
import { DocHeader, DocsFrontmatter } from '@kolkrabbi/kol-workshop'
import { usePageMeta } from '@kolkrabbi/kol-shell'
import PreviewSwitch from '../lib/PreviewSwitch.jsx'
import { PREVIEWS } from '../lib/previews-registry.js'
import { getComponentBySlug, CATEGORY_LABELS, slugify } from '../nav/registry.js'
import { MDX_DOCS } from '../nav/vault.js'
import { MEMBERSHIP_FLAGS, SHOWN_IN } from '../nav/classification.js'
import { labelFromSlug } from '../nav/labels.js'
import MdxDoc, { DocArticle } from '../lib/MdxDoc.jsx'
import { mdxComponents, Api } from '../lib/mdx-components.jsx'
import { useFrontmatter } from '../lib/frontmatter.jsx'
import API_GEN from '../usage/api-tables.json'

const H2 = mdxComponents.h2
import { buildProvenance, Pager, CodeLine, InstallBlock, Nested, relatedOf } from '../lib/component-page-parts.jsx'

const COMPONENT_DOCS = import.meta.glob('../docs/components/*.mdx', { eager: true })
const mdxFor = (name) => COMPONENT_DOCS[`../docs/components/${name}.mdx`] ?? null

export default function ComponentPage() {
  const { slug } = useParams()
  const c = getComponentBySlug(slug)
  const showFrontmatter = useFrontmatter('page')
  usePageMeta(c ? {
    tags: MDX_DOCS.find((d) => d.href === `/components/${c.slug}`)?.metadata?.tags ?? [`domain/components/${c.category}`, ...(c.function ? [`pattern/${c.function}`] : [])],
    related: [
      ...relatedOf(c).map((x) => ({ to: `/components/${x.slug}`, label: x.displayName, icon: 'component-01' })),
    ],
  } : null)
  if (!c) return <Navigate to="/components" replace />

  const flag = MEMBERSHIP_FLAGS[c.name]
  const flagNotice = flag ? (
    <p className="kol-helper-12 text-emphasis border border-fg-32 rounded px-4 py-3 mb-6">
      Membership — {flag}
    </p>
  ) : null

  const mdx = mdxFor(c.name)
  if (mdx) return <>{flagNotice}<MdxDoc module={mdx} component={c} /></>

  const hasApi = (API_GEN[c.name] || []).length > 0
  const members = c.members || []

  return (
    <>
      {flagNotice}
      <DocArticle
        frontmatter={showFrontmatter && (
          <DocsFrontmatter
            metadata={{
              title: c.displayName,
              type: 'reference',
              status: 'active',
              tags: [`domain/components/${c.category}`, ...(c.function ? [`pattern/${c.function}`] : [])],
              description: c.description,
              ...buildProvenance(c),
            }}
          />
        )}
        header={(
          <DocHeader
            eyebrow={`Components / ${CATEGORY_LABELS[c.category] ?? c.category}`}
            title={c.displayName}
            lede={c.description}
          />
        )}
        pager={<Pager slug={c.slug} />}
      >
        {PREVIEWS[c.name] && <PreviewSwitch entry={PREVIEWS[c.name]} />}
        {!PREVIEWS[c.name] && PREVIEWS[SHOWN_IN[c.name]] && (
          <>
            <p className="kol-doc-body">{`${c.displayName} is shown inside the ${labelFromSlug(SHOWN_IN[c.name])} preview.`}</p>
            <PreviewSwitch entry={PREVIEWS[SHOWN_IN[c.name]]} />
          </>
        )}

        <H2>Installation</H2>
        <InstallBlock pkg={c.pkg} />

        <H2>Usage</H2>
        <CodeLine text={`import { ${[c.name, ...members.map((m) => m.name)].join(', ')} } from '${c.pkg}'`} />

        {members.length > 0 && (
          <>
            <H2>Parts</H2>
            <p className="kol-doc-body">{`${c.displayName} composes from these parts — import them from the same package.`}</p>
            {members.map((m) => (
              <div key={m.name} className="flex flex-col gap-3">
                <h3 id={slugify(m.name)} className="kol-sans-heading-05 text-emphasis scroll-mt-20">{m.displayName}</h3>
                {m.description && <p className="kol-sans-body-02 text-body">{m.description}</p>}
                {PREVIEWS[m.name] && <PreviewSwitch entry={PREVIEWS[m.name]} />}
              </div>
            ))}
          </>
        )}

        {hasApi && (
          <>
            <H2>API Reference</H2>
            <Api name={c.name} />
          </>
        )}
        <Nested component={c} Heading={H2} />
      </DocArticle>
    </>
  )
}
