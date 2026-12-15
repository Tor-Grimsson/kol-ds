import { useMemo } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import IconBrowser from '../lib/IconBrowser.jsx'
import { PageHeader } from '@kolkrabbi/kol-component'
import { DocHeader } from '@kolkrabbi/kol-workshop'
import HomeDoc from '../lib/HomeDoc.jsx'
import { findCategory } from '../nav/icon-categories.js'
import { ICON_SETS, label, byOrder } from '../nav/icon-sets.js'
import ChapterHome from '../lib/ChapterHome.jsx'
import { getCut, getTags } from '@kolkrabbi/kol-icons'

const DEFAULT_SET = 'kol-icon-set-interface'

const CUT_LABEL = { stroke: 'Stroke', solid: 'Solid', color: 'Color' }
const TYPES = ['Stroke', 'Solid', 'Color']
const APP_TAGS = ['editor', 'atlas']
const TAG_FILTER = { label: 'Tag', key: 'tags', values: APP_TAGS }

const pairUp = (items) => {
  const byName = new Map(items.map((i) => [i.name, i]))
  return items.flatMap((i) => {
    const stroke = i.name.endsWith('-solid') && byName.get(i.name.slice(0, -6))
    if (stroke) return []
    const solid = byName.get(`${i.name}-solid`)
    return solid ? [{ ...i, solid: solid.name, type: ['Stroke', 'Solid'], tags: [...(i.tags ?? []), solid.name], meta: [...(i.meta ?? []), ['Solid', solid.name]] }] : [i]
  })
}

function useQuery() {
  const [params, setParams] = useSearchParams()
  const onSearchChange = (q) => setParams((p) => { const n = new URLSearchParams(p); if (q) n.set('q', q); else n.delete('q'); return n }, { replace: true })
  return { searchValue: params.get('q') ?? '', onSearchChange }
}

const ALL_ITEMS = pairUp(Object.values(ICON_SETS).flatMap((x) => Object.keys(x.groups).sort(byOrder).flatMap((folder) =>
  x.groups[folder].map((name) => ({ name, set: x.title, category: label(folder), group: `${x.title} / ${label(folder)}`, type: CUT_LABEL[getCut(name)] ?? 'Stroke', tags: getTags(name) })))))
const ALL_CATEGORIES = [...new Set(ALL_ITEMS.map((i) => i.category))]

/**
 * IconsGallery — THE icons page: `/icons` carries no segment and takes the
 * default set; `/icons/:set` names one.
 *
 * PORTED VERBATIM from kol-website `apps/brand/src/pages/IconsGallery.jsx`
 * (user 2026-08-27: "brand/icons is a much nicer icon display"; made THE
 * page 2026-09-02 when the showcase's own grouped list was retired for
 * hand-rolling chrome the DS ships). Only the imports are adapted — brand's
 * page frame, title hook and keyline component → a plain section and the
 * showcase's icon-controls — plus two deliberate deviations, both in the
 * header cluster: a SET Dropdown (the showcase ships two sets and the picker
 * has to be visible, not only a URL), and brand's stub settings button
 * dropped (an empty onClick is not a control). And one for the phone: the
 * cluster WRAPS and the size Dropdown is `w-24`, not brand's `w-48` — at 390
 * the row measured 364px in a 342px track and scrolled `main` sideways; the
 * values are two or three digits, the width was a wide-header aesthetic.
 * Everything else is class-for-class.
 *
 * The app tier's catalog page, as kol-monitor / kol-mirror / kol-fxr render it
 * (user 2026-08-27): the shell `PageHeader`, `ContentFilters` (title · filter ·
 * search, the gallery's own controls in the header's right slot, LIST / GRID
 * under the divider), `ContentCollection` six across, `ContentCard catalog`
 * with the glyph in the media slot, its name as the title and its group as
 * the detail; the list form is `ContentRow catalog`. The folder groups are
 * filter chips, one at a time — no per-group sections, no dividers.
 *
 * The controls are the one thing the family does not own, and they ride the
 * seam kol-r2b2's FileList uses for its own: ground and guide are icon
 * `ViewToggle`s, size is a `Dropdown`.
 */
export default function IconsGallery() {
  const { set, group } = useParams()
  const query = useQuery()
  const meta = ICON_SETS[set ?? DEFAULT_SET]

  const category = set && group ? findCategory(set, group) : null
  const orderedFolders = useMemo(() => {
    if (!meta) return []
    return Object.keys(meta.groups).filter((f) => category ? category.groups.includes(f) : !group || f === group).sort(byOrder)
  }, [meta, group, category])

  const items = useMemo(
    () => pairUp(orderedFolders.flatMap((folder) =>
      meta.groups[folder].map((name) => ({ name, group: label(folder), folder, type: CUT_LABEL[getCut(name)] ?? 'Stroke', tags: getTags(name) })))),
    [orderedFolders, meta],
  )

  if (!set) {
    return (
      <ChapterHome home="icons" title="Sets" noteHeader="Holds" items={Object.entries(ICON_SETS).map(([k, x]) => ({ to: `/icons/${k}`, label: x.title, note: `${Object.keys(x.groups).length} groups · ${Object.values(x.groups).flat().length} icons` }))}>
        <IconBrowser
          {...query}
          items={ALL_ITEMS}
          filterGroups={[
            { label: 'Set', key: 'set', values: Object.values(ICON_SETS).map((x) => x.title) },
            { label: 'Type', key: 'type', values: TYPES },
            TAG_FILTER,
            { label: 'Category', key: 'category', values: ALL_CATEGORIES },
          ]}
        />
      </ChapterHome>
    )
  }

  if (!meta || (group && !meta.groups[group] && !category)) {
    return (
      <section id="icons-gallery">
        <PageHeader size="sm" voice="mono" title="Unknown set" />
        <p className="kol-mono-12 text-fg-48 mt-6">No icon set named “{set}”{group ? ` with a group “${group}”` : ''}.</p>
      </section>
    )
  }

  return (
    <section id={`icons-${set ?? DEFAULT_SET}`} className="flex flex-col gap-10 pb-24">
      {group
        ? <DocHeader eyebrow={meta.title} title={category ? category.name : label(group)} lede={category ? `${items.length} icons in ${category.groups.length} groups. Click any icon to copy its name.` : `${items.length} icons in the ${label(group)} group. Click any icon to copy its name.`} />
        : <HomeDoc key={set ?? DEFAULT_SET} id={set ?? DEFAULT_SET} />}

      <IconBrowser
        {...query}
        items={items}
        filterGroups={[
          { label: 'Type', key: 'type', values: TYPES },
          TAG_FILTER,
          ...(group && !category ? [] : [{ label: 'Tags', key: 'group', values: orderedFolders.map(label) }]),
        ]}
      />
    </section>
  )
}
