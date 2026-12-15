import ContentMedia from './ContentMedia.jsx'
import ContentText from './ContentText.jsx'
import { useAppItem } from './AppItem.jsx'
import { toneClass } from '../utilities/tone.js'
import { IconLoader } from '@kolkrabbi/kol-icons'

/**
 * ContentRow — The row form of a content card. the row form of the content-card system: leading thumb (where
 * the variant has one) beside the ruled text. Box values — thumb size, gap,
 * padding, frame — default per variant to the RULED structures from the live
 * review (06-content-card-system.md §2 boxes): default is a bare table-like
 * line with a 48px thumb; catalog/print are framed between-headers with a
 * 36 square thumb when `media` is passed (none without); article rides a 120px 16:9 thumb; work a framed 64px row; typeface a
 * framed no-thumb block.
 *
 * @param {string}    variant   file | app | catalog | print | article | work | typeface | roster
 *                             (`app` = the file row with `verbs` · `menuItems` slotted — AppItem.jsx)
 *                             (`default` is an alias of `file`). `roster` is the pickable
 *                             row: filled tile, no border or divider, a FIXED 56px height the
 *                             content fills, a 40px square thumb and two truncated lines.
 * @param {ReactNode|false} media  thumb content (omit → placeholder; `false` → no thumb at all — the
 *                             content HAS no cover, as against one that failed to load)
 * @param {number|'fill'} thumb  thumb edge px — overrides the ruled default; 0 hides; `'fill'` = a square
 *                             the height of the row's content, whatever the step (WorkListingRowsAndFilters)
 * @param {string}    ratio     thumb aspect-ratio — overrides the ruled default.
 *                             Under `thumb="fill"` the step is the thumb's HEIGHT,
 *                             so a non-square ratio widens the thumb rather than
 *                             growing the row past its step (ruled 2026-08-30)
 * @param {number}    paddingY  vertical padding px — overrides the ruled default
 * @param {number}    minHeight the row's step in px — overrides the variant's
 * @param {'width'|'height'} ratioAxis  under `thumb="fill"`, WHICH AXIS PAYS for a
 *                             non-square `ratio`. `width` (default) holds the height
 *                             at the step and narrows the thumb; `height` holds the
 *                             width and lets the thumb grow taller than the step
 * @param {{label: ReactNode, value: ReactNode}[]} specs  label/value pairs on the
 *                             row's trailing edge, independent of variant.
 *                             Horizontal variants only — `typeface` is a column
 *                             and takes a band through `footer` instead.
 * @param {boolean}   selected
 * @param {Function}  onClick
 * @param {string}    tagVariant  the tag chip (CardTagsNoVisibleFill, 2026-09-01): default follows the BOX — a solid
 *   surface fill keeps `tertiary` (the /work row it was minted for), a plain or washed box takes `primary`
 * text slots + *Class seams forwarded to ContentText.
 */

const S2 = 'var(--kol-spacing-2)', S3 = 'var(--kol-spacing-3)', S4 = 'var(--kol-spacing-4)', S6 = 'var(--kol-spacing-6)'
const BOX = {
  file:  { thumb: 72, ratio: '1 / 1', pad: '0px', gap: '0px', align: 'items-stretch', bg: 'var(--kol-fg-02)', clip: true, plate: S3 },
  slide: { thumb: 'fill', ratio: '16 / 9', pad: `${S2} 0`, gap: S3, align: 'items-center', divider: true, minH: 64 },
  catalog:  { thumb: 36,  mediaOnly: true, ratio: '1 / 1',  pad: `0 ${S3}`,     gap: S3, frame: 'var(--kol-fg-04)', bg: 'var(--kol-surface-tertiary)', minH: 36, align: 'items-center', hover: 'var(--kol-oq-04)' },
  article:  { thumb: 120, ratio: '1 / 1',  pad: '0',           gap: S6, align: 'items-start', thumbBg: 'var(--kol-fg-12)', hover: 'var(--kol-oq-02)' },
  showcase: { thumb: 'fill', ratio: '1 / 1', pad: S4, gap: S4, frame: 'transparent', frameHover: 'var(--kol-fg-08)', bg: 'var(--kol-surface-secondary)', minH: 168, heightSm: 168, align: 'items-stretch', thumbRadius: 'var(--kol-radius-2)', thumbBorder: false },
  roster: { thumb: 40, ratio: '1 / 1', pad: S2, gap: S2, height: 56, align: 'items-stretch',
            bg: 'var(--kol-surface-secondary)', hover: 'var(--kol-fg-04)',
            thumbBg: 'var(--kol-fg-04)', thumbBorder: false },
  showcaseCanvas: { thumb: 0, ratio: '1 / 1', pad: S6, gap: S6, column: true, minH: 160, align: 'items-start',
                    bg: 'var(--kol-surface-secondary)', frame: 'transparent', frameHover: 'var(--kol-fg-08)' },
}

const ALIAS = { default: 'file', print: 'catalog', work: 'showcase', typeface: 'showcaseCanvas' }
const LAYOUT_KEY = { column: 'showcaseCanvas', line: 'showcase' }

export default function ContentRow({
  variant: variantProp = 'file',
  layout,
  media,
  thumb,
  ratio,
  paddingY,
  actions,
  footer,
  specs,
  minHeight,
  ratioAxis = 'width',
  selected = false,
  onClick,
  onContextMenu,
  onDoubleClick,
  href,
  onNavigate,
  tagVariant,
  bg,
  tone,
  className = '',
  ...text
}) {
  const app = useAppItem(variantProp, { title: text.title, verbs: text.verbs, download: text.download, menuItems: text.menuItems, date: text.date, size: text.size, media, back: text.back, tone, tags: text.tags, details: text.details, onTags: text.onTags, note: text.note, onNote: text.onNote, mark: text.mark, onCover: text.onCover, onInsert: text.onInsert, images: text.images, onImages: text.onImages, onBack: text.onBack, row: true })
  delete text.verbs; delete text.download; delete text.menuItems; delete text.details; delete text.onTags; delete text.note; delete text.onNote; delete text.mark; delete text.onCover; delete text.onInsert; delete text.back; delete text.images; delete text.onImages; delete text.onBack
  if (app) {
    delete text.tags
    variantProp = 'file'
    tone = app.tone
    media = app.media
    actions = app.actions ?? actions
    onContextMenu = app.onContextMenu ?? onContextMenu
    text.date = app.date
    text.size = app.size
  }
  const aliased = ALIAS[variantProp] ?? variantProp
  const variant = aliased.startsWith('showcase') && layout ? LAYOUT_KEY[layout] ?? aliased : aliased
  const box = BOX[variant] ?? BOX.file
  const ground = bg ?? (tone ? 'var(--kol-tone-bg)' : box.bg)
  const hover = tone && !app ? 'var(--kol-tone-hover-bg)' : box.hover
  const thumbPx = thumb ?? (media === false || (box.mediaOnly && media == null) ? 0 : box.thumb)
  const padY = (paddingY != null ? `${paddingY}px` : String(box.pad)).trim().split(/\s+/)[0]

  const vars = {
    '--kol-row-pad': paddingY != null ? `${paddingY}px 0` : box.pad,
    '--kol-row-pad-md': box.padMd,
    '--kol-row-gap': box.gap,
    '--kol-row-gap-md': box.gapMd,
    '--kol-row-min-h': minHeight != null ? `${minHeight}px` : box.minH != null ? `${box.minH}px` : undefined,
    '--kol-row-min-h-md': box.minHMd != null ? `${box.minHMd}px` : undefined,
    '--kol-row-h': box.height != null ? `${minHeight ?? box.height}px` : undefined,
    '--kol-row-h-sm': box.heightSm != null ? `${minHeight ?? box.heightSm}px` : undefined,
    '--kol-row-pad-y': padY,
    '--kol-row-thumb': thumbPx === 'fill'
      ? 'calc(var(--kol-row-min-h, 96px) - 2 * var(--kol-row-pad-y, 0px))'
      : `${thumbPx}px`,
    '--kol-row-thumb-md': box.thumbMd != null ? `${box.thumbMd}px` : undefined,
    '--kol-row-thumb-ratio': ratio ?? box.ratio,
    '--kol-content-hover-bg': hover,
    '--kol-content-hover-border': box.frameHover,
    '--kol-row-bg': selected ? 'var(--kol-fg-04)' : ground,
    '--kol-row-border': box.frame || undefined,
  }

  const nav = (event) => {
    if (onNavigate) onNavigate(event, href)
    if (onClick) onClick(event)
  }
  const interactive = href || onClick

  const inner = box.column ? (
    <>
      <ContentText variant={app ? 'app' : variant} form="row" className="w-full" tagVariant={tagVariant ?? (/surface-/.test(ground ?? '') ? 'tertiary' : 'primary')} {...text} />
      {footer}
    </>
  ) : (
    <>
      {(thumbPx === 'fill' || thumbPx > 0) && (
        <div className={`kol-row-thumb shrink-0 ${box.plate ? 'self-stretch' : 'self-start'} ${thumbPx === 'fill' ? 'is-fill' : ''} ${thumbPx === 'fill' && ratioAxis === 'height' ? 'pays-height' : ''}`.replace(/\s+/g, ' ').trim()}>
          <ContentMedia
            ratio={null}
            radius={!box.clip}
            border={box.thumbBorder ?? false}
            bg={box.thumbBg}
            className={box.thumbRadius ? 'rounded-[var(--kol-radius-2)]' : ''}
          >
            {media}
          </ContentMedia>
        </div>
      )}
      {box.plate ? (
        <div className="flex flex-1 min-w-0 items-stretch" style={{ padding: box.plate, gap: box.plateGap ?? box.plate }}>
          <ContentText variant={app ? 'app' : variant} form="row" className="min-w-0 flex-1 justify-between [&_.kol-mono-12]:leading-none" tagVariant={tagVariant ?? (/surface-/.test(ground ?? '') ? 'tertiary' : 'primary')} {...text} />
          {actions && <div className="shrink-0">{actions}</div>}
        </div>
      ) : (
      <ContentText variant={app ? 'app' : variant} form="row" className={`flex-1 ${box.height != null ? 'py-[2px]' : ''}`.trim()} tagVariant={tagVariant ?? (/surface-/.test(ground ?? '') ? 'tertiary' : 'primary')} {...text} />
      )}
      {specs?.length > 0 && (
        <dl className="kol-row-specs shrink-0">
          {specs.map(({ label, value }, i) => (
            <div key={label ?? i}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
      {actions && !box.plate && <div className="shrink-0">{actions}</div>}
    </>
  )

  const common = {
    className: `kol-row group flex ${toneClass(tone)} ${box.column ? 'flex-col' : ''} ${box.align} ${box.height != null ? 'kol-row--fixed' : ''} ${box.heightSm != null ? 'kol-row--fixed-sm' : ''} ${box.divider ? 'kol-row--divided' : ''} ${box.frame ? 'rounded-[var(--kol-radius-4)] border' : ''} ${box.clip ? 'overflow-hidden rounded-[var(--kol-radius-4)]' : ''} ${interactive ? 'cursor-pointer select-none' : ''} ${interactive && hover ? 'kol-content-hover' : ''} ${interactive && box.frameHover ? 'kol-content-hover-frame' : ''} ${className}`.trim(),
    style: vars,
  }

  if (href) return <a href={href} onClick={nav} {...common}>{inner}</a>
  if (onClick) {
    return (
      <div
        onClick={onClick}
        onContextMenu={onContextMenu}
        onDoubleClick={onDoubleClick}
        data-selected={selected || undefined}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key !== 'Enter' && e.key !== ' ') return
          e.preventDefault()
          onClick(e)
        }}
        {...common}
      >
        {inner}
      </div>
    )
  }
  return <div {...common}>{inner}</div>
}
