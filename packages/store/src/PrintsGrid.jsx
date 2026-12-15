import { useMemo, useState } from 'react'
import { ContentCard, ContentFilters } from '@kolkrabbi/kol-component'

const cardImage = (print, rolls) => {
  const shot = rolls[print.slug] ?? 'artwork'
  return (shot === 'mockup' ? print.detailImages?.[0] : print.image) ?? print.image
}

/**
 * PrintsGrid — A filterable grid of prints. the filterable storefront grid organism: a ContentFilters shell
 * (category / year facets + search + view toggle) wrapping a responsive grid of
 * `ContentCard variant="catalog"` (image-only, flip on select). Cards shuffle once on mount so the wall reorders on
 * each load. Clicking a card reports its rect + slug via `onCardClick` for a
 * FLIP-into-detail transition; `activeSlug` flips the matching card face.
 *
 * Page-severed and data-injected: the monorepo route's SEO head and hardcoded
 * `prints`/`filterData` import are dropped — the catalog enters through
 * `prints`. The "Custom Commissions" FoundryCTA (DS chrome, not commerce) is
 * removed; pass an optional `ctaSlot` to render your own footer CTA. Filter
 * facets default to distinct category + year values derived from `prints`;
 * override with `filterGroups`.
 *
 * @param {Object[]}  prints        product catalog ({ id, slug, name, category, year, image, detailImages? })
 * @param {Array}     filterGroups  ContentFilters groups ([{label,key,values}]); default derived from `prints`
 * @param {string}    title         section title (default 'All Prints')
 * @param {Function}  onCardClick   (rect, slug) => void — forwarded to each card
 * @param {string}    activeSlug    slug of the flipped/active card
 * @param {ReactNode} ctaSlot       optional footer CTA node (replaces the app's FoundryCTA)
 * @param {boolean}   shuffle       one-time shuffle of `prints` on mount (default true)
 * @param {string}    className     extra classes on the wrapping <main>
 */
export default function PrintsGrid({
  prints = [],
  filterGroups,
  title = 'All Prints',
  onCardClick,
  activeSlug,
  ctaSlot,
  shuffle = true,
  className = '',
}) {
  const [items] = useState(() => (shuffle ? [...prints].sort(() => Math.random() - 0.5) : prints))
  const [rolls] = useState(() =>
    Object.fromEntries(prints.map((p) => [p.slug, Math.random() < 0.5 && p.detailImages?.[0] ? 'mockup' : 'artwork'])),
  )

  const resolvedGroups = useMemo(() => {
    if (filterGroups) return filterGroups
    const categories = [...new Set(prints.map((p) => p.category).filter(Boolean))].sort()
    const years = [...new Set(prints.map((p) => p.year).filter(Boolean))].sort((a, b) => b - a)
    const groups = []
    if (categories.length) groups.push({ label: 'Category', key: 'category', values: categories })
    if (years.length) groups.push({ label: 'Year', key: 'year', values: years })
    return groups
  }, [filterGroups, prints])

  const renderPrints = (filteredItems) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {filteredItems.map((print, index) => (
        <div
          key={print.id}
          className="reveal"
          style={{ '--reveal-delay': `${Math.min(index * 0.08, 0.5)}s` }}
        >
          <ContentCard
            variant="catalog"
            flip
            fade
            ratio="1 / 1.41421"
            media={<img src={cardImage(print, rolls)} alt={print.name} loading="lazy" className="h-full w-full object-cover" />}
            selected={print.slug === activeSlug}
            onClick={(e) => onCardClick?.(e.currentTarget.getBoundingClientRect(), print.slug)}
          />
        </div>
      ))}
    </div>
  )

  return (
    <main className={`min-h-screen w-full overflow-x-hidden bg-surface-primary pb-24 ${className}`}>
      <section aria-label="Print catalog" className="max-w-[1400px] mx-auto px-6 md:px-8 pt-24">
        <ContentFilters
          items={items}
          title={title}
          totalCount={prints.length}
          filterGroups={resolvedGroups}
          renderItem={renderPrints}
        />
      </section>

      {ctaSlot}
    </main>
  )
}
