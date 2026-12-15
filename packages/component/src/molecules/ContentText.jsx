/**
 * ContentText — the ruled text block of the content-card system.
 *
 * Renders the per-variant / per-form type ramp ruled 2026-08-15
 * (docs/documentation/03-components/06-content-card-system.md §3). The laws:
 * title is the ONLY slot that steps between card and row (size only, one
 * family); body and meta are identical in both forms; ink is three roles
 * (emphasis · body · meta). `kol-helper-*` is out of this family — it is not
 * mono with line-height 1, it also carries weight 500 and 0.06em tracking, so
 * a helper field beside a mono one reads as a different voice.
 *
 * Every type class is a SEAM: pass `<slot>Class` to replace the ruled
 * class+ink string whole (consumers on their own faces swap here). Passing
 * nothing renders the ruled values.
 *
 * @param {string} variant   default | catalog | print | article | work | typeface
 * @param {string} form      card | row
 * @param {ReactNode} title
 * @param {ReactNode} body       article · work · typeface
 * @param {ReactNode} eyebrow    article only — THE EYEBROW HAS ONE NAME (2026-08-27); `kicker` is its alias
 * @param {ReactNode} detail     catalog · print
 * @param {ReactNode} date       default · article · typeface
 * @param {'card'|'row'|'hero'} form  the block's form; `hero` is article's featured text (ContentCard `hero`)
 * @param {ReactNode} size       default · article (file size / read length)
 * @param {ReactNode} meta       work · slide (a line under the title) — never `app`, whose text is the file's (2026-10-23)
 * @param {number}    gap        inner line gap in px (defaults per variant/form)
 * @param {string}    tagVariant the Tag variant the `tags` slot draws (default `primary` — a soft ink wash that reads as a chip
 *   on a plain surface; CardTagsNoVisibleFill, kol-website 2026-09-01: `tertiary` is surface-primary with no border and was
 *   INVISIBLE on every card that sits on surface-primary). ContentCard / ContentRow pass `tertiary` for a box with a
 *   solid surface fill — the /work row the variant was minted for — and `primary` otherwise
 * @param {string}    titleClass … eyebrowClass (alias `kickerClass`), bodyClass, detailClass,
 *                    dateClass, sizeClass, metaClass — full class overrides
 * @param {'subtle'|'meta'|'body'|'lede'|'strong'|'shout'|'scream'|'emphasis'} text - ONE ink role for every slot, replacing the ink each ramp hardcodes (`text-emphasis` on a title, `text-meta` on a date). It also re-inks a `<slot>Class` override, which is the point: an override replaces the ramp string WHOLE, so `kickerClass="kol-sans-body-01"` silently drops the `text-meta` the ramp carried and the kicker jumps to inherited ink (kol-client-hrafn, `contentcard-bg-and-text-props` 2026-09-03). `text` sets the level once instead of re-specifying eight ramps. It FLATTENS the hierarchy by design — every slot lands on the same role — so a card that wants its own relative steps still passes per-slot classes
 */

import Tag from '../atoms/Tag.jsx'

const RAMP = {
  file: {
    card: { title: 'kol-sans-heading-05 text-emphasis truncate', date: 'kol-mono-12 text-meta whitespace-nowrap', size: 'kol-mono-12 text-meta whitespace-nowrap' },
    row:  { title: 'kol-sans-heading-05 text-emphasis truncate', date: 'kol-mono-12 text-meta whitespace-nowrap', size: 'kol-mono-12 text-meta whitespace-nowrap' },
  },
  slide: {
    card: { title: 'kol-sans-heading-04 text-emphasis truncate', date: 'kol-mono-12 text-meta', size: 'kol-mono-12 text-meta', meta: 'kol-mono-12 text-meta' },
    row:  { title: 'kol-sans-heading-05 text-emphasis truncate', date: 'kol-mono-12 text-meta', size: 'kol-mono-12 text-meta', meta: 'kol-mono-12 text-meta' },
  },
  catalog: {
    card: { title: 'kol-mono-14 text-emphasis', detail: 'kol-mono-10 text-meta truncate' },
    row:  { title: 'kol-mono-12 text-emphasis truncate', detail: 'kol-mono-10 text-meta truncate' },
  },
  article: {
    card: { eyebrow: 'kol-mono-12 text-meta', title: 'kol-sans-heading-03 text-emphasis kol-content-title-dim', body: 'kol-mono-14 text-body', date: 'kol-mono-12 text-meta', size: 'kol-mono-12 text-meta', tags: 'flex flex-wrap gap-2' },
    row:  { eyebrow: 'kol-mono-12 text-meta', title: 'kol-sans-heading-04 text-emphasis kol-content-title-dim', body: 'kol-mono-12 text-body', date: 'kol-mono-12 text-meta', size: 'kol-mono-12 text-meta', tags: 'flex flex-wrap gap-2' },
    hero: { eyebrow: 'kol-eyebrow tracking-wide text-body', title: 'kol-sans-display-03 uppercase line-clamp-2 kol-content-title-dim', body: 'kol-mono-14 text-meta line-clamp-2', date: 'kol-mono-12 text-meta', size: 'kol-mono-12 text-meta', tags: 'flex flex-wrap gap-2' },
  },
  showcase: {
    card: { title: 'kol-sans-display-03 text-fg-inverse truncate', meta: 'kol-helper-12 uppercase text-[color-mix(in_srgb,var(--kol-surface-on-inverse)_80%,transparent)]', body: 'kol-mono-14 text-[color-mix(in_srgb,var(--kol-surface-on-inverse)_64%,transparent)]', date: 'kol-mono-12 text-[color-mix(in_srgb,var(--kol-surface-on-inverse)_48%,transparent)]', tags: 'flex flex-wrap gap-2' },
    row:  { title: 'kol-mono-14 uppercase text-emphasis truncate', body: 'kol-sans-heading-03 leading-tight text-emphasis truncate', meta: 'kol-mono-14 text-emphasis', date: 'kol-mono-12 text-body', tags: 'flex flex-wrap items-center gap-1.5 max-md:flex-nowrap max-md:overflow-hidden' },
  },
  roster: {
    row: { title: 'kol-mono-14 text-scream truncate', meta: 'kol-mono-12 text-meta truncate' },
  },
  showcaseCanvas: {
    card: { title: 'kol-mono-14 uppercase text-emphasis', body: 'kol-mono-12 text-meta', date: 'kol-mono-12 text-meta' },
    row:  { title: 'kol-mono-14 uppercase text-emphasis', body: 'kol-mono-12 text-meta', detail: 'kol-mono-14 text-emphasis', date: 'kol-mono-12 text-body' },
  },
}

const ORDER = {
  file:  { card: ['title', ['group', 'date', 'size']], row: ['title', ['group', 'date', 'size']] },
  slide: { card: ['title', ['group', 'date', 'size', 'meta']], row: ['title', ['group', 'date', 'size', 'meta']] },
  catalog:  { card: ['title', 'detail'], row: [['lead', 'title', 'detail']] },
  article:  { card: ['tags', 'eyebrow', ['stack', 'title', 'body'], ['group', 'date', 'size']], row: ['eyebrow', ['stack', 'title', 'body'], ['group', 'date', 'size']] },
  articleHero: ['eyebrow', ['stack', 'title', 'body'], ['group', 'date', 'size']],
  showcase: { card: ['title', 'meta'], row: [['between', ['stack', 'title', 'tags'], ['stack', 'meta', 'date']], 'body'] },
  showcaseCanvas: { card: ['title', 'body'], row: [['between', ['stack', 'title', 'body'], ['stack', 'detail', 'date']]] },
  roster: { row: ['title', 'meta'] },
}

const FILL = { showcase: true, roster: true }

const STACK = {
  showcase: 'var(--kol-spacing-2)',
  showcaseCanvas: 'var(--kol-spacing-2)',
}

const GAPS = {
  file: { card: 'var(--kol-spacing-3)', row: 'var(--kol-spacing-2)' },
  slide: { card: 'var(--kol-spacing-3)', row: 'var(--kol-spacing-2)' },
  catalog: { card: 'var(--kol-spacing-1)', row: 'var(--kol-spacing-2)' },
  article: { card: 'var(--kol-spacing-3)', row: 'var(--kol-spacing-3)', hero: 'var(--kol-spacing-3)' },
  showcase: { card: 'var(--kol-spacing-2)', row: 'var(--kol-spacing-4)' },
  showcaseCanvas: { card: 'var(--kol-spacing-2)', row: 'var(--kol-spacing-6)' },
  roster: { row: 'var(--kol-spacing-1)' },
}

const ALIAS = { default: 'file', app: 'file', print: 'catalog', work: 'showcase', typeface: 'showcaseCanvas' }

const warned = new Set()
function warnUnknownSlots(unknown) {
  for (const key of Object.keys(unknown)) {
    if (warned.has(key)) continue
    warned.add(key)
    console.warn(
      `ContentText: "${key}" is not a text slot and was ignored. `
      + 'Slots: title · body · eyebrow (kicker) · detail · date · size · meta · tags, '
      + 'each with a matching *Class. This warning is dev-only.',
    )
  }
}

export default function ContentText({
  variant: variantProp = 'file',
  form = 'card',
  title, body, eyebrow, kicker, detail, date, size, meta, tags,
  gap, clamp, tagVariant = 'primary',
  titleClass, bodyClass, eyebrowClass, kickerClass, detailClass, dateClass, sizeClass, metaClass, tagsClass,
  text,
  className = '',
  ...unknown
}) {
  if (import.meta.env.DEV) warnUnknownSlots(unknown)
  eyebrow = eyebrow ?? kicker
  eyebrowClass = eyebrowClass ?? kickerClass
  const variant = ALIAS[variantProp] ?? variantProp
  const ramp = RAMP[variant]?.[form] ?? RAMP.file[form] ?? RAMP.file.card
  const order = (form === 'hero' && ORDER[`${variant}Hero`]) || ORDER[variant]?.[form] || ORDER.file.card
  const values = { title, body, eyebrow, detail, date, size, meta, tags }
  const overrides = { title: titleClass, body: bodyClass, eyebrow: eyebrowClass, detail: detailClass, date: dateClass, size: sizeClass, meta: metaClass, tags: tagsClass }

  const extra = (slot) => (slot === 'body' && clamp ? ` line-clamp-${clamp}` : '')

  const hook = (slot) => (overrides[slot] && /\bkol-content-title-dim\b/.test(ramp[slot] ?? '') ? ' kol-content-title-dim' : '')

  const content = (slot) => {
    const v = values[slot]
    if (!Array.isArray(v)) return v
    if (slot === 'tags')
      return v.map((t, i) =>
        typeof t === 'string' || typeof t === 'number' ? (
          <Tag key={i} variant={tagVariant} size="sm">{t}</Tag>
        ) : t
      )
    return v.map((item, i) => <span key={i}>{item}</span>)
  }
  const spread = (slot) => (Array.isArray(values[slot]) && slot !== 'tags' ? ' flex flex-wrap gap-2' : '')

  const INK = /\btext-(?:subtle|meta|body|lede|strong|shout|scream|emphasis|fg-\d+)\b/g
  const ink = (cls) =>
    text ? `${cls.replace(INK, '').replace(/\s+/g, ' ').trim()} text-${text}` : cls

  const line = (slot) =>
    values[slot] == null ? null : (
      <div key={slot} className={`${ink(overrides[slot] ?? ramp[slot] ?? '')}${extra(slot)}${hook(slot)}${spread(slot)}`.trim()}>{content(slot)}</div>
    )

  const wrapGroup = variant === 'file' && variantProp !== 'app'
  const render = (entry, i, trailing = false) => {
    if (typeof entry === 'string') return line(entry)
    const [kind, ...slots] = entry
    const split = kind === 'between' || kind === 'lead'
    const parts = slots.map((s, j) => render(s, j, split && j === slots.length - 1)).filter(Boolean)
    if (!parts.length) return null
    if (kind === 'stack') {
      return (
        <div key={`stack-${i}`} className={`flex w-full min-w-0 flex-col ${trailing ? 'items-end text-right' : 'items-start text-left'}`} style={{ gap: STACK[variant] ?? 'var(--kol-spacing-1)' }}>
          {parts}
        </div>
      )
    }
    return (
      <div
        key={`${kind}-${i}`}
        className={`flex min-w-0 ${wrapGroup && kind === 'group' ? 'flex-wrap' : ''} ${parts.length > 1 && Array.isArray(slots[slots.length - 1]) ? 'items-center' : 'items-baseline'} ${split ? 'justify-between' : ''}`}
        style={wrapGroup && kind === 'group' ? { columnGap: 'var(--kol-spacing-6)', rowGap: 0 } : { gap: 'var(--kol-spacing-6)' }}
      >
        {split && parts.length > 1
          ? parts.map((p, j) => (
              <div key={j} className={kind === 'lead'
                ? (j === 0 ? 'min-w-0' : 'min-w-0 flex-1 text-right')
                : (j === 0 ? 'min-w-0 flex-1' : 'shrink-0 text-right')}>{p}</div>
            ))
          : parts}
      </div>
    )
  }

  const nodes = order.map((entry, i) => render(entry, i))

  return (
    <div
      className={`flex min-w-0 flex-col ${FILL[variant] && form === 'row' ? 'self-stretch justify-between' : ''} ${className}`.trim()}
      style={{ gap: typeof gap === 'number' ? `${gap}px` : gap ?? GAPS[variant]?.[form] ?? 'var(--kol-spacing-2)' }}
    >
      {nodes}
    </div>
  )
}
