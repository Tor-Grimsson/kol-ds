import { useLayoutEffect, useRef, useState } from 'react'
import ContentMedia from './ContentMedia.jsx'
import ContentText from './ContentText.jsx'
import Output from './Output.jsx'
import { useAppItem } from './AppItem.jsx'
import { toneClass } from '../utilities/tone.js'
import Button from '../atoms/Button.jsx'
import Toggle from '../atoms/Toggle.jsx'
import { Tooltip } from '../utilities/Popover.jsx'
import IconGlyph from '../utilities/IconGlyph.jsx'

/**
 * ContentCard: the card form of the content-card system. Variants differ in
 * text composition, media ratio, and the RULED box structure, all defaulted
 * from the live review (06-content-card-system.md §2/§3):
 *
 *   stack      media (own ratio) on top, text plate below: default · article · work
 *   fill-card  the CARD is the ratio frame; media fills the remainder above
 *              the plate: catalog · print (the A4 cards)
 *   canvas     the card is the ratio frame; media fills it absolutely and the
 *              text plate floats on top: typeface (details over specimen)
 *
 * EXPANDED (2026-08-26, the GridCard retirement): a fill-card variant with
 * `expanded` grows to a 2×2 cell: `grid-column / grid-row: span 2`, no
 * ratio: and flips to a ROW: media on the right at 50%, `expandedContent`
 * (the info field + button the consumer authors) on the left in a lg-padded,
 * space-between column. Verbatim the 2×2 GridCard shipped; without it the
 * three GridCard repos could not swap. Neighbour-hiding stays consumer-side.
 *
 * Padding spells the TOKENS (--kol-pad-card-{sm,md,lg} = 12/16/24), never a
 * literal. Passing `pad` overrides the plate padding with one token step
 * (named `pad`, not `size`: `size` is the ruled TEXT slot). Image-only cards
 * (print) pass no text slots and render no plate. Exotic chrome (drawers,
 * keylines, specimens) is consumer content through `media`.
 *
 * APP (CatalogAppVariant, kol-fxr 2026-10-23): `variant="app"` is the `file` card with an app
 * library's parts slotted from `verbs` (`{ rename?, duplicate?, remove? }`), `download` and
 * `menuItems`: download on the cover, cog over trash in the plate, the page's one menu on
 * right-click. `date` takes ms, `size` bytes, `media` a src. See AppItem.jsx.
 *
 * THE BACK (AppCardBackCover, kol-monitor 2026-10-24): `back` is a SECOND cover, a src or a node,
 * passed as `media` is: revealed on hover and on keyboard focus, never on `selected` (the print
 * flip rides `selected`, so a consumer could not put it on hover without the card reading as
 * selected). Monitor's case: the patch's OUTPUT in front, the rack it was built on behind. `backReveal`
 * is HOW it shows: `flip-image` (the media turns, the plate and the corner controls stay; default),
 * `flip-card` (the whole card turns, the back fills it, bare), `hover` (the back cuts in over the
 * front, no motion): three treatments on the open-questions page (round 17) for the user's pick; the
 * losers go after his ruling. The choreography is kol-theme's (`[data-back]`, kol-animation.css);
 * reduced motion makes both flips the cut; touch has no hover and keeps the front. Absent `back` = the
 * card as it was. Not `reveal`: that name is the canvas card's overlay NODE.
 *
 * THE WHOLE CARD TURNS, ON A KEY, HOVER OPT-IN (AppCardWholeFlip, kol-monitor 2026-10-24, user: *"it doesnt truly
 * flip the card, there is still the background that remains"* · *"make the cards flip on a shortcut and disable the
 * hover"* · *"hover flips card? default off"*). `flip-card` is a 3D turner AROUND the card: the card root, plate, text,
 * controls, its own ground: is the front face, and the back is a second full face on the card's surface
 * (surface-secondary, the card's radius) holding the picture; nothing stays behind. `flipped` (controlled) turns the
 * card: `CatalogPage` and `HubHome` take a page-level one, so a page turns every card on a key, and `backHover`
 * (default false) opts the hover (and keyboard focus) reveal in. The faces swap by backface, never a timed visibility.
 */

const RATIOS = {
  file: '1 / 1',
  slide: '16 / 9',
  catalog: '1 / 1.41421',
  article: '16 / 9',
  showcase: '3 / 4',
  showcaseCanvas: '1 / 1.41421',
}

const BOX = {
  file:  { layout: 'stack', border: null, bg: 'var(--kol-fg-02)', pad: 'var(--kol-pad-card-sm)' },
  slide: { layout: 'stack', border: null, bg: 'var(--kol-surface-primary)', pad: 'var(--kol-pad-card-sm)' },
  catalog:  { layout: 'fill-card', border: 'transparent', bg: 'var(--kol-fg-04)', pad: 'var(--kol-pad-card-sm) var(--kol-pad-card-md)', plateTop: true, plateBg: 'var(--kol-surface-primary)', frameHover: 'var(--kol-fg-04)' },
  article:  { layout: 'stack', border: null, bg: null, pad: '0', mediaGap: 'var(--kol-spacing-4)' },
  showcase: { layout: 'drawer', border: 'var(--kol-fg-04)', bg: null, pad: 'var(--kol-pad-card-md)', padMd: 'var(--kol-pad-card-lg)' },
  showcaseCanvas: { layout: 'canvas', border: 'transparent', bg: 'var(--kol-surface-secondary)', pad: 'var(--kol-pad-card-lg)', height: 500 },
}

const HOVER = {
  file:  null,
  slide: 'var(--kol-surface-primary)',
  catalog:  'var(--kol-surface-tertiary)',
  article:  null,
  showcase: null,
  showcaseCanvas: 'var(--kol-surface-inverse)',
}

const MEDIA = {
  showcase: { zoom: true },
  article: { frame: false, borderHover: true, zoom: false },
}

const ALIAS = { default: 'file', print: 'catalog', work: 'showcase', typeface: 'showcaseCanvas' }
const LAYOUT_KEY = { canvas: 'showcaseCanvas', drawer: 'showcase' }

function ContentCardDefault({
  variant: variantProp = 'file',
  layout,
  hero = false,
  label,
  pad,
  tagVariant,
  media,
  ratio,
  fit,
  frame,
  ring,
  zoom,
  flip,
  fade,
  back,
  backReveal = 'flip-image',
  flipped = false,
  backHover = false,
  plateRule,
  bg,
  tone,
  control,
  controlStart,
  reveal,
  actions,
  expanded = false,
  expandedContent,
  selected = false,
  onClick,
  onContextMenu,
  onDoubleClick,
  href,
  onNavigate,
  className = '',
  ...text
}) {
  const app = useAppItem(variantProp, { title: text.title, verbs: text.verbs, download: text.download, menuItems: text.menuItems, date: text.date, size: text.size, media, back, tone, tags: text.tags, details: text.details, onTags: text.onTags, note: text.note, onNote: text.onNote, mark: text.mark, onCover: text.onCover, onInsert: text.onInsert, images: text.images, onImages: text.onImages, onBack: text.onBack })
  delete text.verbs; delete text.download; delete text.menuItems; delete text.details; delete text.onTags; delete text.note; delete text.onNote; delete text.mark; delete text.onCover; delete text.onInsert; delete text.images; delete text.onImages; delete text.onBack
  if (app) {
    delete text.tags
    variantProp = 'file'
    tone = app.tone
    media = app.media
    control = app.control ?? control
    controlStart = app.controlStart ?? controlStart
    actions = app.actions ?? actions
    onContextMenu = app.onContextMenu ?? onContextMenu
    text.date = app.date
    text.size = app.size
  }
  const aliased = ALIAS[variantProp] ?? variantProp
  const variant = aliased.startsWith('showcase') && layout ? LAYOUT_KEY[layout] ?? aliased : aliased
  const box = BOX[variant] ?? BOX.file
  const ground = bg ?? (tone ? 'var(--kol-tone-bg)' : box.bg)
  const doFlip = flip ?? box.flip
  const isHero = hero && variant === 'article'
  const { meta: heroMeta, ...textSlots } = text
  if (!isHero) Object.assign(textSlots, { meta: text.meta })
  if (isHero) delete textSlots.tags
  const metaChips = isHero && heroMeta != null ? (Array.isArray(heroMeta) ? heroMeta : [heroMeta]) : null
  const heroHeader = isHero && (label != null || metaChips?.length) ? (
    <div className="kol-card-hero-header flex items-center justify-between" style={{ marginBottom: 'var(--kol-spacing-4)' }}>
      {label != null && <div className="kol-helper-14 text-body">{label}</div>}
      {metaChips?.length > 0 && (
        <div className="flex gap-3 kol-helper-12 text-meta">
          {metaChips.map((item, i) => <span key={i}>{item}</span>)}
        </div>
      )}
    </div>
  ) : null
  const r = ratio ?? RATIOS[variant]
  const padding = pad ? `var(--kol-pad-card-${pad})` : box.pad
  const [padBlock, padInline = padBlock] = String(padding ?? '0').trim().split(/\s+/)
  const actionsRef = useRef(null)
  const [actionsW, setActionsW] = useState(0)
  useLayoutEffect(() => {
    const el = actionsRef.current
    if (!el) { setActionsW(0); return undefined }
    const measure = () => setActionsW(el.offsetWidth)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [actions != null])
  const hasText = ['title', 'body', 'kicker', 'detail', 'date', 'size', 'meta', 'tags'].some((k) => textSlots[k] != null)
  const hasPlate = hasText || actions != null
  const framed = box.border != null || ground != null

  const noMedia = media === false

  const backNode = back == null ? null
    : typeof back === 'string' ? <img src={back} alt="" className="size-full object-cover" style={{ objectPosition: 'var(--kol-media-focus, center)' }} /> : back
  const backMode = backNode && !noMedia && (box.layout === 'stack' || backReveal === 'flip-card') ? backReveal : null
  const backFace = backMode ? <div className="kol-card-face kol-card-face--back"><ContentMedia ratio={null} {...{ radius: !framed, fit: 'cover' }}>{backNode}</ContentMedia></div> : null

  const textNode = hasPlate ? (
    <div
      className="kol-card-plate relative"
      style={{
        '--kol-plate-pad': padding,
        '--kol-plate-actions-w': actionsW ? `calc(${actionsW}px + ${padInline})` : undefined,
        '--kol-plate-pad-md': box.padMd,
        padding,
        marginTop: box.layout === 'stack' && !noMedia ? box.mediaGap : box.layout === 'fill-card' && noMedia ? 'auto' : undefined,
        borderTop: (plateRule ?? box.plateTop) ? '1px solid var(--kol-fg-04)' : undefined,
        background: box.layout === 'drawer' ? 'var(--kol-surface-inverse)' : box.plateBg,
        color: box.layout === 'drawer' ? 'var(--kol-fg-inverse)' : undefined,
        position: 'relative',
        zIndex: box.layout === 'canvas' ? 1 : undefined,
      }}
    >
      {hasText && <ContentText variant={app ? 'app' : variant} form={isHero ? 'hero' : 'card'} className={actionsW ? 'min-w-0 pr-[var(--kol-plate-actions-w)]' : ''} tagVariant={tagVariant ?? (/surface-/.test(ground ?? '') ? 'tertiary' : 'primary')} {...textSlots} />}
      {actions && (
        <div
          ref={actionsRef}
          className="absolute flex"
          style={{ top: padBlock, bottom: padBlock, right: padInline }}
        >
          {actions}
        </div>
      )}
    </div>
  ) : null

  const mediaRadius = !framed
  const mediaProps = {
    radius: mediaRadius,
    fit: fit ?? MEDIA[variant]?.fit,
    frame: frame ?? MEDIA[variant]?.frame ?? false,
    ring: ring ?? MEDIA[variant]?.ring ?? false,
    borderHover: MEDIA[variant]?.borderHover ?? false,
    zoom: zoom ?? (isHero ? 'hero' : variant === 'catalog' ? media != null : MEDIA[variant]?.zoom ?? false),
    fade: fade ?? MEDIA[variant]?.fade ?? false,
  }

  const fillRatio = expanded ? { ratio: 'var(--kol-media-ratio)', className: 'md:h-full' } : { ratio: null }

  const controlNode = control ? <div className="kol-frame-control">{control}</div> : null
  const controlStartNode = controlStart
    ? <div className="kol-frame-control kol-frame-control--top-left">{controlStart}</div>
    : null

  const body =
    box.layout === 'stack' ? (
      <>
        {heroHeader}
        {!noMedia && (
          <div className="relative">
            {backMode && backMode !== 'flip-card' ? (
              <div className="kol-card-turn">
                <div className="kol-card-turn-inner">
                  <div className="kol-card-face kol-card-face--front"><ContentMedia ratio={r} {...mediaProps}>{media}</ContentMedia></div>
                  {backFace}
                </div>
              </div>
            ) : (
              <ContentMedia ratio={r} {...mediaProps}>{media}</ContentMedia>
            )}
            {controlNode}
            {controlStartNode}
          </div>
        )}
        {textNode}
      </>
    ) : box.layout === 'fill-card' ? (
      <>
        {!noMedia && (
        <div
          className={`flex-1 min-w-0 min-h-0 relative overflow-hidden ${expanded ? 'max-md:flex-none md:flex-[0_0_50%] [--kol-media-ratio:var(--kol-card-ratio)] md:[--kol-media-ratio:auto]' : ''}`}
          style={{ ...(expanded ? { '--kol-card-ratio': r ?? '3 / 2' } : null), ...(doFlip ? { perspective: '1000px' } : null) }}
        >
          {doFlip ? (
            <div className="h-full w-full" style={{ transformStyle: 'preserve-3d', backfaceVisibility: 'hidden', transition: 'transform 0.4s ease-out', transform: selected ? 'rotateY(180deg)' : 'rotateY(0deg)' }}>
              <ContentMedia {...fillRatio} {...mediaProps}>{media}</ContentMedia>
            </div>
          ) : (
            <ContentMedia {...fillRatio} {...mediaProps}>{media}</ContentMedia>
          )}
          {controlNode}
          {controlStartNode}
        </div>
        )}
        {expanded ? (
          <div
            className="flex flex-1 flex-col justify-between overflow-auto"
            style={{ padding: 'var(--kol-pad-card-lg)' }}
          >
            {expandedContent}
          </div>
        ) : textNode}
      </>
    ) : box.layout === 'drawer' ? (
      <>
        {!noMedia && (
          <div className="relative h-full">
            <ContentMedia ratio={null} {...mediaProps}>{media}</ContentMedia>
            {controlNode}
            {controlStartNode}
          </div>
        )}
        {textNode && <div className="kol-card-drawer">{textNode}</div>}
      </>
    ) : (
      <>
        {!noMedia && (
          <div className="kol-card-canvas-media absolute" style={{ inset: 0 }}>
            <ContentMedia ratio={null} {...mediaProps}>{media}</ContentMedia>
            {controlNode}
            {controlStartNode}
          </div>
        )}
        {textNode}
        {reveal != null && (
          <div className="kol-card-reveal absolute inset-0 flex items-center justify-center p-8 pointer-events-none" style={{ zIndex: 2 }}>{reveal}</div>
        )}
      </>
    )

  const turned = body

  const nav = (event) => {
    if (onNavigate) onNavigate(event, href)
    if (onClick) onClick(event)
  }
  const interactive = href || onClick
  const hoverBg = tone && !app ? 'var(--kol-tone-hover-bg)' : HOVER[variant]

  const common = {
    'data-tags': isHero && Array.isArray(text.tags) && text.tags.length ? text.tags.join(' ') : undefined,
    'data-back': backMode && backMode !== 'flip-card' ? backMode : undefined,
    'data-back-hover': backMode && backMode !== 'flip-card' && backHover ? '' : undefined,
    'data-flipped': backMode && backMode !== 'flip-card' && flipped ? '' : undefined,
    className: `kol-card group flex ${toneClass(tone)} ${box.layout === 'canvas' && reveal != null ? 'has-reveal' : ''} ${expanded ? 'flex-col md:flex-row-reverse' : 'flex-col'} ${box.layout === 'drawer' ? 'relative overflow-hidden rounded-[var(--kol-radius-4)]' : ''} ${framed ? 'overflow-hidden rounded-[var(--kol-radius-4)]' : ''} ${box.border ? 'border' : ''} ${box.layout === 'canvas' ? 'relative' : ''} ${interactive ? 'cursor-pointer select-none' : ''} ${hoverBg && interactive ? 'kol-content-hover' : ''} ${interactive && box.frameHover ? 'kol-content-hover-frame' : ''} ${className}`.trim(),
    style: {
      '--kol-card-bg': ground ?? undefined,
      '--kol-card-border': box.border ? (selected ? 'var(--kol-fg-64)' : box.border) : undefined,
      '--kol-content-hover-bg': hoverBg ?? undefined,
      '--kol-content-hover-border': box.frameHover ?? undefined,
      aspectRatio: box.height || expanded ? undefined : (box.layout !== 'stack' ? r : undefined),
      height: box.height,
      gridColumn: expanded ? 'span 2' : undefined,
      gridRow: expanded ? 'span 2' : undefined,
      transition: expandedContent != null ? 'all 300ms var(--kol-ease-house)' : undefined,
    },
  }

  const turn = (root) => backMode === 'flip-card' ? (
    <div className="kol-card-turn" data-back="flip-card" data-back-hover={backHover ? '' : undefined} data-flipped={flipped ? '' : undefined} style={{ gridColumn: common.style.gridColumn, gridRow: common.style.gridRow }}>
      <div className="kol-card-turn-inner">
        <div className="kol-card-face kol-card-face--front">{root}</div>
        <div className="kol-card-face kol-card-face--back overflow-hidden rounded-[var(--kol-radius-4)] bg-surface-secondary" aria-hidden={!flipped || undefined}>
          <ContentMedia ratio={null} radius={false} fit="cover">{backNode}</ContentMedia>
        </div>
      </div>
    </div>
  ) : root

  if (href) {
    return turn(<a href={href} onClick={nav} {...common}>{turned}</a>)
  }
  if (onClick) {
    return turn(
      <article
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
        {turned}
      </article>,
    )
  }
  return turn(<article {...common}>{turned}</article>)
}

const RTF_KOLBOX = new Intl.RelativeTimeFormat('en', { numeric: 'always' })
const STEPS_KOLBOX = [['year', 31536e6], ['month', 2592e6], ['week', 6048e5], ['day', 864e5], ['hour', 36e5], ['minute', 6e4], ['second', 1e3]]
export const fileAgo = (t) => {
  if (!t) return ''
  const d = t - Date.now()
  const [unit, ms] = STEPS_KOLBOX.find(([, s]) => Math.abs(d) >= s) ?? STEPS_KOLBOX[STEPS_KOLBOX.length - 1]
  return RTF_KOLBOX.format(Math.round(d / ms), unit)
}
export const fileDay = (t) => (t ? new Date(t).toISOString().slice(0, 10) : '')

/**
 * The record card, drawn by `file`. `ratio` lays the cover under the whole card with the foot over it; `coverRatio` is the
 * cover's own shape, with the foot under it (16 / 9 unset). `inset` leaves 8 round the picture. `foot` is a row under the
 * name and `meta` for controls 24 high, its children spread from the left to the right; the card grows by it, and a press
 * on anything in it neither selects nor opens the card.
 */
function ContentCardRecord({ file, media, meta, foot, onOpen, onSelect, selected = false, ratio, coverRatio = '16 / 9', inset = false, fit = 'contain', onDownload, onStar, onSettings, onRemove, onMenu }) {
  const stop = (fn) => (e) => { e.stopPropagation(); fn(file, e) }
  const keep = (e) => { if (e.target !== e.currentTarget) e.stopPropagation() }
  const src = file.coverSvg ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(file.coverSvg)}` : file.thumb
  const picture = (aspect) => <Output src={media == null ? src : undefined} fit={fit === 'cover' ? 'cover' : 'contain'} aspect={aspect} ground="none" radius={0}>{media}</Output>
  return (
    <div
      role="listitem"
      tabIndex={0}
      aria-label={file.name}
      onClick={onSelect ? (e) => onSelect(file, e) : undefined}
      onDoubleClick={() => onOpen?.(file)}
      onKeyDown={(e) => { if (e.key === 'Enter' && e.target === e.currentTarget) onOpen?.(file) }}
      data-selected={selected || undefined}
      onContextMenu={onMenu ? (e) => { e.preventDefault(); onMenu(file, e) } : undefined}
      className={`kol-content-card--record group flex cursor-default flex-col overflow-hidden border outline-none ${ratio ? 'relative' : ''}`}
      style={ratio ? { aspectRatio: ratio } : undefined}
      data-file-card={file.id}
    >
      <div className={`kol-content-card-cover min-h-0 shrink-0 ${ratio ? 'absolute inset-0' : 'relative'}`} data-file-cover>
        {inset
          ? <div className={ratio ? 'size-full p-2' : 'relative w-full'} style={ratio ? undefined : { aspectRatio: coverRatio }}><div className={ratio ? 'size-full' : 'absolute inset-2'}>{picture(null)}</div></div>
          : picture(ratio ? null : coverRatio)}
        {file.mark && (
          <span className="absolute top-4 left-4">
            <Tooltip label={file.mark.label}>
              <span role="img" aria-label={file.mark.label} className="kol-content-card-mark kol-content-card-on-panel flex size-6 items-center justify-center" data-file-mark>
                {typeof file.mark.icon === 'string' ? <IconGlyph name={file.mark.icon} /> : file.mark.icon}
              </span>
            </Tooltip>
          </span>
        )}
        <span className="absolute top-4 right-4 flex gap-1">
          {onDownload && <Tooltip label="Download"><Button iconOnly="download" aria-label="Download" onClick={stop(onDownload)} onDoubleClick={(e) => e.stopPropagation()} className="kol-content-card-on-panel size-6!" /></Tooltip>}
          {onStar && <Toggle variant="plain" icon="star" iconOn="star-solid" label="Star" title={file.starred ? 'Unstar' : 'Star'} color="starred" pressed={!!file.starred} onChange={() => onStar(file)} onDoubleClick={(e) => e.stopPropagation()} className={`kol-content-card-on-panel ${file.starred ? '' : 'invisible group-hover:visible group-focus-within:visible group-data-selected:visible [@media(hover:none)]:visible'}`} data-file-star />}
        </span>
      </div>
      <div className={ratio ? 'absolute inset-x-0 bottom-0 bg-inherit' : 'contents'}>
        <div className={`kol-content-card-foot flex h-[59px] shrink-0 items-center gap-3 border-t px-4 py-3 ${ratio ? 'bg-inherit' : ''}`}>
          {file.icon != null && typeof file.icon !== 'string' ? file.icon : <IconGlyph name={file.icon ?? 'file'} className="kol-content-card-icon" />}
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="kol-content-card-name truncate">{file.name}</span>
            {meta != null
              ? <span className="kol-content-card-meta flex items-center gap-3 truncate" data-file-meta>{meta}</span>
              : file.size != null
              ? <span className="kol-content-card-meta flex gap-3 truncate" data-file-meta><span>{fileDay(file.modified)}</span><span>{file.size}</span></span>
              : <span className="kol-content-card-edited truncate">Edited {fileAgo(file.modified)}</span>}
          </div>
          {(onSettings || onRemove) && (
            <span className={`-mr-2 flex shrink-0 flex-col ${onMenu ? 'pointer-fine:hidden' : ''}`} onDoubleClick={(e) => e.stopPropagation()}>
              {onSettings && <Tooltip label="Settings"><Button iconOnly="settings-01" aria-label="Settings" onClick={stop(onSettings)} className="size-6!" /></Tooltip>}
              {onRemove && <Tooltip label="Delete"><Button iconOnly="trash" aria-label="Delete" onClick={stop(onRemove)} className="size-6!" /></Tooltip>}
            </span>
          )}
        </div>
        {foot != null && <div className="flex min-h-6 shrink-0 items-center justify-between gap-2 px-4 pb-3" onClick={keep} onDoubleClick={keep} data-file-controls>{foot}</div>}
      </div>
    </div>
  )
}

export default function ContentCard({ variant, ...props }) {
  if (props.file) return <ContentCardRecord {...props} />
  return <ContentCardDefault {...props} variant={variant} />
}
