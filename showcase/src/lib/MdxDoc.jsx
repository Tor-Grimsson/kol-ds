import { MDXProvider } from '@mdx-js/react'
import { DocHeader, DocsFrontmatter } from '@kolkrabbi/kol-workshop'
import { mdxComponents } from './mdx-components.jsx'
import { buildProvenance, Pager, Nested } from './component-page-parts.jsx'
import { CATEGORY_LABELS } from '../nav/registry.js'
import { useFrontmatter } from './frontmatter.jsx'

/**
 * MdxDoc — renders one `.mdx` page: its `meta` export becomes the DocHeader,
 * its body renders through the shared component map (Preview / Api / heading
 * anchors) with no per-file imports.
 *
 * Doc identity (2026-07-30 ruling): `meta.id` is the STABLE handle — a number,
 * never reused, never renumbered; `meta.slug` is the URL and may change with
 * the title. Cross-links resolve through the id so a rename can't break them.
 *
 * `component` (optional) is the registry entry when this doc IS a component
 * page. It brings the furniture the generated page renders — source-mined meta
 * rows and the A→Z pager — so converting a component to MDX can't quietly drop
 * them. Deliberate order change vs the generated page: meta rows sit under the
 * header rather than under the main preview, because an MDX author places the
 * preview and the position can't be inferred.
 */
export function DocArticle({ frontmatter, header, pager, children }) {
  return (
    <article className="flex w-full min-w-0 flex-col gap-10">
      {frontmatter}
      {header}
      <div className="flex w-full min-w-0 flex-col gap-6 [&_.kol-codeblock-wrapper]:my-0">
        {children}
      </div>
      {pager}
    </article>
  )
}

export default function MdxDoc({ module: mod, component }) {
  const { default: Body, meta = {} } = mod

  const eyebrow = meta.eyebrow
    ?? (component ? `Components / ${CATEGORY_LABELS[component.category] ?? component.category}` : undefined)
  const title = component ? component.displayName : meta.title
  const lede = meta.lede ?? component?.description

  const { title: _t, lede: _l, eyebrow: _e, ...fmMeta } = meta

  const provenance = component ? buildProvenance(component) : {}
  const showFrontmatter = useFrontmatter('page')

  return (
    <DocArticle
      frontmatter={showFrontmatter && <DocsFrontmatter metadata={{ ...fmMeta, ...(title ? { title } : {}), ...provenance }} />}
      header={(title || eyebrow) && <DocHeader eyebrow={eyebrow} title={title} lede={lede} />}
      pager={component && <Pager slug={component.slug} />}
    >
      <MDXProvider components={mdxComponents}>
        <Body />
      </MDXProvider>
      {component && <Nested component={component} Heading={mdxComponents.h2} />}
    </DocArticle>
  )
}
