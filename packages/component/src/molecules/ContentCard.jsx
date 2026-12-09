import { useLayoutEffect, useRef, useState } from 'react'
import ContentMedia from './ContentMedia.jsx'
import ContentText from './ContentText.jsx'
import { useAppItem } from './AppItem.jsx'
import { toneClass } from '../utilities/tone.js'
import Button from '../atoms/Button.jsx'
import { Tooltip } from '../utilities/Popover.jsx'
import IconGlyph from '../utilities/IconGlyph.jsx'

/**
 * ContentCard — the card form of the content-card system. Variants differ in
 * text composition, media ratio, and the RULED box structure, all defaulted
 * from the live review (06-content-card-system.md §2/§3):
 *
 *   stack      media (own ratio) on top, text plate below  — default · article · work
 *   fill-card  the CARD is the ratio frame; media fills the remainder above
 *              the plate — catalog · print (the A4 cards)
 *   canvas     the card is the ratio frame; media fills it absolutely and the
 *              text plate floats on top — typeface (details over specimen)
 *
 * EXPANDED (2026-08-26, the GridCard retirement): a fill-card variant with
 * `expanded` grows to a 2×2 cell — `grid-column / grid-row: span 2`, no
 * ratio — and flips to a ROW: media on the right at 50%, `expandedContent`
 * (the info field + button the consumer authors) on the left in a lg-padded,
 * space-between column. Verbatim the 2×2 GridCard shipped; without it the
 * three GridCard repos could not swap. Neighbour-hiding stays consumer-side.
 *
 * Padding spells the TOKENS (--kol-pad-card-{sm,md,lg} = 12/16/24), never a
 * literal. Passing `pad` overrides the plate padding with one token step
 * (named `pad`, not `size` — `size` is the ruled TEXT slot). Image-only cards
 * (print) pass no text slots and render no plate. Exotic chrome (drawers,
 * keylines, specimens) is consumer content through `media`.
 *
 * APP (CatalogAppVariant, kol-fxr 2026-10-23): `variant="app"` is the `file` card with an app
 * library's parts slotted from `verbs` (`{ rename?, duplicate?, remove? }`), `download` and
 * `menuItems` — download on the cover, cog over trash in the plate, the page's one menu on
 * right-click. `date` takes ms, `size` bytes, `media` a src. See AppItem.jsx.
 *
 * THE BACK (AppCardBackCover, kol-monitor 2026-10-24): `back` is a SECOND cover — a src or a node,
 * passed as `media` is — revealed on hover and on keyboard focus, never on `selected` (the print
 * flip rides `selected`, so a consumer could not put it on hover without the card reading as
 * selected). Monitor's case: the patch's OUTPUT in front, the rack it was built on behind. `backReveal`
 * is HOW it shows — `flip-image` (the media turns, the plate and the corner controls stay; default),
 * `flip-card` (the whole card turns, the back fills it, bare), `hover` (the back cuts in over the
 * front, no motion) — three treatments on the open-questions page (round 17) for the user's pick; the
 * losers go after his ruling. The choreography is kol-theme's (`[data-back]`, kol-animation.css);
 * reduced motion makes both flips the cut; touch has no hover and keeps the front. Absent `back` = the
 * card as it was. Not `reveal`: that name is the canvas card's overlay NODE.
 *
 * THE WHOLE CARD TURNS, ON A KEY, HOVER OPT-IN (AppCardWholeFlip, kol-monitor 2026-10-24 — user: *"it doesnt truly
 * flip the card, there is still the background that remains"* · *"make the cards flip on a shortcut and disable the
 * hover"* · *"hover flips card? default off"*). `flip-card` is a 3D turner AROUND the card: the card root — plate, text,
 * controls, its own ground — is the front face, and the back is a second full face on the card's surface
 * (surface-secondary, the card's radius) holding the picture; nothing stays behind. `flipped` (controlled) turns the
 * card — `CatalogPage` and `HubHome` take a page-level one, so a page turns every card on a key — and `backHover`
 * (default false) opts the hover (and keyboard focus) reveal in. The faces swap by backface, never a timed visibility.
 */

/* ruled defaults — defaults, not hardcodes; `ratio` stays overridable while
 * the A4 question is open (06-content-card-system.md §4). */
const RATIOS = {
  file: '1 / 1',
  slide: '16 / 9', /* a deck is a 1920×1080 stage (slide-variant-and-shelf-preset, 2026-09-03) */
  catalog: '1 / 1.41421',
  article: '16 / 9',
  showcase: '3 / 4',
  showcaseCanvas: '1 / 1.41421',
}

/* ruled box values per variant, verbatim from the §3 reference cards —
 * paddings in tokens: pad-card-sm 12 · pad-card-md 16 · pad-card-lg 24 */
const BOX = {
  /* no border (ColumnBrowser round, user 2026-08-27: "I don't like the border, I feel
   * like I've said that before" — the ListingCardThumbBorder ruling): the selected
   * state reads from the checked ToggleCheckbox, not a fg-64 border */
  file:  { layout: 'stack', border: null, bg: 'var(--kol-fg-02)', pad: 'var(--kol-pad-card-sm)' },
  /* SLIDE (slide-variant-and-shelf-preset, kol-client-olina 2026-09-03; user: "they are genuinely
   * different with 16:9 layout and those exposed properties"): file's stack — cover on top, the
   * plate below — on the PAGE'S surface, rest and hover (olina's /slide-deck, read off the render).
   * The plate is not a tone (user: "no just controls"); it is this kind's color. */
  slide: { layout: 'stack', border: null, bg: 'var(--kol-surface-primary)', pad: 'var(--kol-pad-card-sm)' },
  /* THE FRAME READS BACKWARDS (CatalogCardFrameAndZoom, kol-website 2026-08-28 — user, on a 212-tile
   * grid: no frame at rest; the old rest value is the hover): a wall of fg-04 frames is a grid of boxes,
   * louder than what they hold. Rest `transparent` (the 1px stays, so the hover step never relayouts),
   * hover fg-04. Was fg-04 → fg-16 (ShellHomeSystem, 2026-08-27). */
  catalog:  { layout: 'fill-card', border: 'transparent', bg: 'var(--kol-fg-04)', pad: 'var(--kol-pad-card-sm) var(--kol-pad-card-md)', plateTop: true, plateBg: 'var(--kol-surface-primary)', frameHover: 'var(--kol-fg-04)' },
  /* flip: PrintGridCard's 3D turn on `isFlipped` → `selected` (ContentRowsAndPrintCard, 2026-08-27) */
  article:  { layout: 'stack', border: null, bg: null, pad: '0', mediaGap: 'var(--kol-spacing-4)' },
  /* work is a DRAWER: image-only at rest, and on hover a light plate rises
   * over the bottom of the artwork carrying the title + meta. This is the
   * shipped WorkCard and it was wrong to reject it as "hiding the title" — a
   * work shelf is a wall of images by design, and the caption is the reveal. */
  showcase: { layout: 'drawer', border: 'var(--kol-fg-04)', bg: null, pad: 'var(--kol-pad-card-md)', padMd: 'var(--kol-pad-card-lg)' },
  /* typeface's card is a FIXED 500px tall specimen board, not a ratio — the
   * shipped item is `h-[500px]`, and a ratio re-crops the glyph at every
   * column width, which is the one thing a specimen must not do. */
  /* REST COLOURS ONLY, TAKEN FROM THE ROW (TypefaceCardRestSkinFix, kol-website
   * 2026-08-30). Filled surface, no outline — `ContentRow`'s showcase pair.
   *
   * 0.140.0 copied `BOX.showcase` from THIS map instead, because it is the
   * entry sitting next to this one. That was wrong: `showcase`'s CARD is a
   * `drawer` — outlined and unfilled — and the ask was to match the ROW, which
   * is filled with no outline. Every /foundry grid card shipped as an outlined
   * empty box, the opposite of the rows beside it.
   *
   * "Make the card look like the row" means READ THE ROW'S BOX. The two maps
   * share variant names and not treatments.
   *
   * `layout`, `pad`, `height`, the RATIO, REVEAL_BG, MEDIA and every
   * hover treatment are untouched and deliberately different.
   *
   * NOT derived with a spread. The row's version of this ask was resolved that
   * way and it carried pad and step along uninvited, then missed `FILL` because
   * it is keyed by variant NAME — a second ticket to undo. `RATIO`, `REVEAL_BG`
   * and `MEDIA` here are separate name-keyed maps too; a spread cannot reach
   * them either. Two values, set by hand. */
  showcaseCanvas: { layout: 'canvas', border: 'transparent', bg: 'var(--kol-surface-secondary)', pad: 'var(--kol-pad-card-lg)', height: 500 },
}

/* HOVER is a bg STEP on the opaque tier, per 05-control-chrome.md's state model
 * — "interactive fills mix ink into the surface via the oq-* tier, never a
 * translucent fg-* wash", because a translucent fill over an image reads as the
 * control vanishing. article is the exception the shipped card already set: it
 * has no surface of its own to step, so it dims its title instead. */
const HOVER = {
  /* file: no fill change on hover (user 2026-10-22: "remove the card background color change on hover") —
   * the cover's zoom and the corner controls are its hover. Was oq-04. */
  file:  null,
  slide: 'var(--kol-surface-primary)', /* the plate holds its color on hover; the drawer control is the affordance */
  catalog:  'var(--kol-surface-tertiary)',
  /* article and work take NO surface hover, and that is a decision not a gap:
   * article has no surface of its own (its media frame, when on, steps its
   * border instead), and work's whole hover IS the drawer rising. A second wash under
   * either would be two answers to one question. */
  article:  null,
  showcase: null,
  showcaseCanvas: 'var(--kol-surface-inverse)',
}

/* per-variant media treatment. `ring` sits OVER the artwork, `frame` UNDER it —
 * see ContentMedia. print rings because an A4 print on a light page has no edge
 * of its own; article CAN frame (opt-in since 0.88.0) because its media is a
 * 16/9 thumbnail that rarely fills its box. */
const MEDIA = {
  /* zoom is for IMAGE-LED cards — where the artwork is the content and the
   * card is a frame around it. A catalog tile whose preview is a diagram, or
   * a default file card whose thumb is a 48px chip, gets nothing from it. */
  /* `print` FOLDED INTO `catalog` 2026-08-29 (user: "print doesnt need to exist
   * all together, it can just use catalog"). Its two behaviours became PROPS,
   * because a 3D turn and an image fade-in are things a card DOES, not kinds of
   * content it holds: `flip` and `fade`. Its zoom is catalog's already (below).
   * `ring` was removed the same day — it stays an opt-in on ContentMedia. */
  showcase: { zoom: true },
  /* frame OFF by default (ListingCardThumbBorder, user 2026-08-27: "I hate
   * border — remove border"): the article thumb's hairline is opt-in —
   * `frame` turns it on, and with it the fg-08 → fg-16 hover step.
   * ZOOM OFF (user 2026-10-24, site-hub W4: "an annoying habit of using article
   * contentcard with a stupid zoom on hover"): a page link is not image-led —
   * the thumb stays put, as the app card's hover fill went (2026-10-23). `zoom`
   * stays an opt-in prop; the hero step is hero's own. */
  article: { frame: false, borderHover: true, zoom: false },
}

/* VARIANTS ARE CONTENT KINDS, NEVER PAGE NAMES (user ruling 2026-08-29:
 * "naming the variants by their use location doesnt make sense, because print
 * doesnt use print variant"). Six page-named variants became four kinds —
 * file · catalog · article · showcase — and the old names alias onto them:
 *
 *   default  → file            the fallback's name described its position
 *   print    → catalog         /prints renders `work` rows and a plateless
 *                              catalog card; `flip` + `fade` became props
 *   work     → showcase        /work is a location; a work is a shown piece
 *   typeface → showcase +      same card, full overlay instead of a drawer
 *              layout="canvas"
 *
 * `layout` is the discriminator inside `showcase` because `reveal` was already
 * taken by the consumer's overlay NODE. Its values are the box vocabulary the
 * component already spoke: drawer (default) · canvas.
 *
 * A FIFTH KIND, `slide` (2026-09-03, user-ruled: a deck is genuinely a different
 * thing from a file — a 16:9 stage carrying a date, a size and a slide count). */
const ALIAS = { default: 'file', print: 'catalog', work: 'showcase', typeface: 'showcaseCanvas' }
const LAYOUT_KEY = { canvas: 'showcaseCanvas', drawer: 'showcase' }

function ContentCardDefault({
  variant: variantProp = 'file',
  layout,
  hero = false,
  label,
  pad,
  /* the tag chip follows the BOX (CardTagsNoVisibleFill, 2026-09-01): a solid
   * surface fill keeps `tertiary`, a plain or washed box takes `primary` */
  tagVariant,
  media,
  ratio,
  fit,
  frame,
  ring,
  zoom,
  /* `flip` + `fade` — behaviours, not variants (the print fold, 2026-08-29) */
  flip,
  fade,
  /* `back` + `backReveal` — the second cover and how it shows (AppCardBackCover, 2026-10-24) */
  back,
  backReveal = 'flip-image',
  /* `flipped` · `backHover` — the controlled turn and the opt-in hover (AppCardWholeFlip, 2026-10-24) */
  flipped = false,
  backHover = false,
  /* plateRule (CatalogCardFrameAndZoom): the plate's top hairline — default the variant's (catalog and
   * print draw it); `false` turns it off without an `!important` in a consumer sheet */
  plateRule,
  /* `bg` — the card's REST fill, overriding the variant's. It sets
   * `--kol-card-bg`, not a background, because the rest colors are custom
   * properties so the hover class can win; that is also why
   * `className="bg-oq-48"` does nothing here and a consumer reaching around the
   * component had to write `className="[--kol-card-bg:var(--kol-oq-48)]"`
   * (kol-client-hrafn, `contentcard-bg-and-text-props` 2026-09-03). The hover
   * step is `--kol-content-hover-bg` and is set separately, so the two do not
   * move together. For the card's INK, pass `text` — it falls through to
   * ContentText with the rest of the slots. */
  bg,
  /* `tone` — the ground from the control set's tone ladder (ContentCardRowTone, kol-fxr 2026-10-22):
   * the rest fill AND its hover step from one `kol-tone-*` bundle, so they move together. `bg`
   * still wins the rest fill when both are passed. Unset → the variant's own ground. */
  tone,
  control,
  controlStart,
  reveal,
  actions,
  expanded = false,
  expandedContent,
  selected = false,
  onClick,
  /* RIGHT-CLICK AND DOUBLE-CLICK RIDE ALONG (user 2026-09-23: *"where are the right click options
   * in grid view … CONSISTENCY"*). A card that takes a click takes the other two gestures the same
   * surface offers on its rows — the file wall's tiles are the same objects its rows are, and a
   * menu that exists on one and not the other is the inconsistency, not a missing feature. */
  onContextMenu,
  onDoubleClick,
  href,
  onNavigate,
  className = '',
  ...text
}) {
  /* `app` (CatalogAppVariant, kol-fxr 2026-10-23) is the `file` card with its parts slotted from
   * `verbs`, `download`, `menuItems`, and `tags`, `details`, `onTags` for the info rail — AppItem.jsx.
   * None of them reach ContentText; an app card's `tags` are the rail's, never chips on the plate. */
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
  /* `layout` only re-keys inside the showcase family — it is not a general
   * escape hatch that would let any variant borrow another's box. */
  const variant = aliased.startsWith('showcase') && layout ? LAYOUT_KEY[layout] ?? aliased : aliased
  const box = BOX[variant] ?? BOX.file
  const ground = bg ?? (tone ? 'var(--kol-tone-bg)' : box.bg)
  const doFlip = flip ?? box.flip
  /* HERO (2026-08-27 — the featured card riding a page's fold; ListingCard
   * size="hero" had no ContentCard equivalent, which is why Stack still
   * imported it): a header row above the media — `label` left, `meta` chips
   * right — the media on the zoom's hero step (1.02), the text on
   * ContentText's `hero` form (display-03 title). article only; the row form
   * has no hero. */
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
  /* the inset takes SINGLE values (ContentCardActionsInsetShorthand, kol-monitor
   * 2026-09-02): `catalog`'s pad is the two-value shorthand `sm md`, and a
   * two-value string is invalid for top / right / bottom — all three dropped
   * and the actions landed at their static position, under the copy at the
   * left, instead of bottom-right (the 2026-08-15 ruling). Block from the
   * first value, inline from the second (or the same one). */
  const [padBlock, padInline = padBlock] = String(padding ?? '0').trim().split(/\s+/)
  /* the copy stops BEFORE the actions (FileCardTitleClearsActions, kol-fxr 2026-10-22): they are
   * absolute, so the text column spanned the plate and a long title's ellipsis landed under the cog.
   * Their measured width (+ one pad) is reserved on the text side, so `truncate` ends left of them. */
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
  /* image-only cards (print) pass no text slots — the empty plate must not render */
  const hasText = ['title', 'body', 'kicker', 'detail', 'date', 'size', 'meta', 'tags'].some((k) => textSlots[k] != null)
  /* `actions` sit IN THE TEXT PLATE, bottom-right (user ruling 2026-08-15:
   * *"space in text bottom right"*). Not stacked under the copy in their own
   * row — that grew the card — and not on the media, which was my call to make
   * and wasn't. The plate is one flex row: text takes the width, actions hold
   * the trailing edge, both bottom-aligned so the buttons sit on the last line
   * of copy rather than floating beside the title. */
  const hasPlate = hasText || actions != null
  /* FRAMED follows the EFFECTIVE fill, not the variant's. `bg` (0.183.0) let a
   * consumer ground an unframed variant, and this line still read the table —
   * so `article` + `bg` painted the ground but kept `framed` false, which
   * dropped the card's own `overflow-hidden rounded-*` AND left `mediaRadius`
   * true: a rounded still floating inside a square grey card, plate corners
   * square (kol-client-hrafn, screenshot-confirmed on 0.183.0, fixed 0.183.1).
   * One prop is not done until every derivation reads it. */
  const framed = box.border != null || ground != null

  /* NO COVER IS NOT A MISSING COVER (content-card-needs-no-cover,
   * kol-client-olina 2026-09-04). `ContentMedia` turns absent children into an
   * `AssetPlaceholder` on purpose — a card whose image failed must not collapse
   * into a text blob, and that dashed MISSING plate is the honest answer for a
   * media library. It is the wrong answer for a markdown note in a database
   * row, which has no picture and never will: their `/notes` page drew a wall
   * of dashed frames with nothing misconfigured.
   *
   * The card cannot tell the two apart — only the consumer knows whether a
   * cover is owed — so it is declared, and `media={false}` declares it: no
   * media slot at all, text takes the full width. `false` rather than a new
   * prop because it is React's own idiom for "render nothing", and because
   * `media={false}` today renders an EMPTY framed box, a state nobody can want.
   * `media={null}` and an omitted `media` keep the placeholder, so every
   * existing consumer is untouched. */
  const noMedia = media === false

  /* THE BACK: a src becomes the cover's `<img>`, cover-cropped at the consumer's `--kol-media-focus`
   * (monitor binds `top left`, so a rack reads its modules — the old rack previews' anchor); a node
   * is the consumer's. The three treatments share two FACES in one TURN; the theme keys the motion
   * off `data-back` on the root. `flip-card` wraps the whole body (below); the other two wrap the
   * media only, so the plate and the corner controls hold still. */
  const backNode = back == null ? null
    : typeof back === 'string' ? <img src={back} alt="" className="size-full object-cover" style={{ objectPosition: 'var(--kol-media-focus, center)' }} /> : back
  /* the media turn is the stack layout's (file · slide · article — the app card is file); flip-card wraps any body */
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
        /* a fill-card with no cover keeps its frame and its plate keeps the FOOT — dropping the media
         * box had floated the plate to the top over an empty frame (user 2026-10-22: "the text section
         * is supposed to be on the bottom") */
        marginTop: box.layout === 'stack' && !noMedia ? box.mediaGap : box.layout === 'fill-card' && noMedia ? 'auto' : undefined,
        borderTop: (plateRule ?? box.plateTop) ? '1px solid var(--kol-fg-04)' : undefined,
        background: box.layout === 'drawer' ? 'var(--kol-surface-inverse)' : box.plateBg,
        color: box.layout === 'drawer' ? 'var(--kol-fg-inverse)' : undefined,
        position: 'relative',
        zIndex: box.layout === 'canvas' ? 1 : undefined,
      }}
    >
      {hasText && <ContentText variant={app ? 'app' : variant} form={isHero ? 'hero' : 'card'} className={actionsW ? 'min-w-0 pr-[var(--kol-plate-actions-w)]' : ''} tagVariant={tagVariant ?? (/surface-/.test(ground ?? '') ? 'tertiary' : 'primary')} {...textSlots} />}
      {/* ABSOLUTE, not a flex sibling: the plate's height moves with the title
        * and the meta, so a laid-out stack would stretch or drift with it. The
        * inset reads the SAME pad token the plate uses, so the icons sit the
        * same distance from the top and right edges as the copy does. */}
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

  /* The CARD clips its own corners when it is framed, so the media must not
   * round again — two radii on one edge is the visible double-round (user
   * ruling 2026-08-15). Unframed variants (`article`) have nothing clipping
   * them, so their media keeps its radius. The ROW is untouched: it does not
   * clip, so ContentRow's thumb rounds as before. */
  const mediaRadius = !framed
  const mediaProps = {
    radius: mediaRadius,
    fit: fit ?? MEDIA[variant]?.fit,
    frame: frame ?? MEDIA[variant]?.frame ?? false,
    ring: ring ?? MEDIA[variant]?.ring ?? false,
    borderHover: MEDIA[variant]?.borderHover ?? false,
    /* a catalog card with REAL media is image-led: it zooms (ShellHomeSystem) */
    zoom: zoom ?? (isHero ? 'hero' : variant === 'catalog' ? media != null : MEDIA[variant]?.zoom ?? false),
    fade: fade ?? MEDIA[variant]?.fade ?? false,
  }

  /* `control` — the in-frame control slot (user ruling 2026-08-15). One node,
   * placed in the media frame's corner by `.kol-frame-control` (kol-theme).
   * The CARD owns WHERE, the consumer owns WHAT: CopyButton, IconFrame with an
   * href, a select indicator — the card knows none of them by name. This is
   * what MediaCard hardcodes as a download link plus a select checkbox, and
   * the reason its media library could not migrate onto ContentCard. */
  const controlNode = control ? <div className="kol-frame-control">{control}</div> : null
  /* The frame's OTHER corner — top-left — for a second control (kol-r2b2
   * 2026-08-27: the select indicator beside the download chip). Port note:
   * becomes `.kol-frame-control--start` in kol-theme; inline until then. */
  const controlStartNode = controlStart
    ? <div className="kol-frame-control kol-frame-control--top-left">{controlStart}</div>
    : null


  const body =
    box.layout === 'stack' ? (
      <>
        {heroHeader}
        {/* the frame-corner controls go with the frame — `.kol-frame-control`
          * positions against the media box, and there is none */}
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
        {/* THE SPLIT HAS A NARROW STEP (ContentCardExpandedSplitStacks, kol-mirror
          * 2026-09-01): below `md` the expanded halves STACK — media on top at
          * its own ratio, content full width under it. Side by side, a 350px
          * card gave each half 174 and the prose 126, and one module's specs
          * ran 1177px tall. The 50% half is a `md:` class now, not an inline
          * style — an inline flex-basis has no breakpoint. */}
        {!noMedia && (
        <div
          className={`flex-1 min-w-0 min-h-0 relative overflow-hidden ${expanded ? 'max-md:flex-none max-md:aspect-[var(--kol-card-ratio)] md:flex-[0_0_50%]' : ''}`}
          style={{ ...(expanded ? { '--kol-card-ratio': r ?? '3 / 2' } : null), ...(doFlip ? { perspective: '1000px' } : null) }}
        >
          {/* the FLIP (print): PrintGridCard's turn, verbatim — preserve-3d,
            * 0.4s ease-out, rotateY(180deg) while `selected`; the consumer's
            * `onClick` reads the rect off `event.currentTarget` for its
            * FLIP-transition (the seam was always reachable) */}
          {doFlip ? (
            <div className="h-full w-full" style={{ transformStyle: 'preserve-3d', backfaceVisibility: 'hidden', transition: 'transform 0.4s ease-out', transform: selected ? 'rotateY(180deg)' : 'rotateY(0deg)' }}>
              <ContentMedia ratio={null} {...mediaProps}>{media}</ContentMedia>
            </div>
          ) : (
            <ContentMedia ratio={null} {...mediaProps}>{media}</ContentMedia>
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
        {/* the plate is INVERSE and hidden until hover — `kol-card-drawer` owns
          * the reveal so the transition sits with the rest of the chrome */}
        {textNode && <div className="kol-card-drawer">{textNode}</div>}
      </>
    ) : (
      /* canvas — media fills the frame, plate floats on top. `reveal`
       * (TypefaceCardAndRow, 2026-08-27): on hover the plate and the media
       * fade out and the reveal node fades in — the card owns the
       * choreography (kol-theme `.kol-card.has-reveal`), the consumer owns the
       * node (what it says and which face it wears are never the family's). */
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

  /* `flip-card` wraps the ROOT below — the whole card is the front face (AppCardWholeFlip) */
  const turned = body

  /* THE ROOT FOLLOWS THE AFFORDANCE. A card that navigates must be a real <a>:
   * middle-click, cmd-click, focus order, "copy link address" and every screen
   * reader's link list all come from the tag, and none of them can be added
   * back with a click handler. `onNavigate` is the SPA seam — call it, and if
   * it does not preventDefault the browser follows the href, so the card works
   * with or without a router.
   *
   * A card with only onClick stays an <article> but becomes operable: a div you
   * can click and cannot focus is the single most common a11y regression in a
   * card family, and it is what every shipped variant here had. */
  const nav = (event) => {
    if (onNavigate) onNavigate(event, href)
    if (onClick) onClick(event)
  }
  const interactive = href || onClick
  /* `app` keeps file's no-fill hover (AppCardNoHoverFill): its default tone must not bring the tone's hover step */
  const hoverBg = tone && !app ? 'var(--kol-tone-hover-bg)' : HOVER[variant]

  const common = {
    'data-tags': isHero && Array.isArray(text.tags) && text.tags.length ? text.tags.join(' ') : undefined,
    /* flip-card's attributes ride the turner around the root (below); the other two treatments mark the root */
    'data-back': backMode && backMode !== 'flip-card' ? backMode : undefined,
    'data-back-hover': backMode && backMode !== 'flip-card' && backHover ? '' : undefined,
    'data-flipped': backMode && backMode !== 'flip-card' && flipped ? '' : undefined,
    className: `kol-card group flex ${toneClass(tone)} ${box.layout === 'canvas' && reveal != null ? 'has-reveal' : ''} ${expanded ? 'flex-col md:flex-row-reverse' : 'flex-col'} ${box.layout === 'drawer' ? 'relative overflow-hidden rounded-[var(--kol-radius-4)]' : ''} ${framed ? 'overflow-hidden rounded-[var(--kol-radius-4)]' : ''} ${box.border ? 'border' : ''} ${box.layout === 'canvas' ? 'relative' : ''} ${interactive ? 'cursor-pointer select-none' : ''} ${hoverBg && interactive ? 'kol-content-hover' : ''} ${interactive && box.frameHover ? 'kol-content-hover-frame' : ''} ${className}`.trim(),
    style: {
      /* same reason as ContentRow: rest colors are PROPERTIES, because an
       * inline background/borderColor outranks the hover class and the step
       * would never render. */
      '--kol-card-bg': ground ?? undefined,
      '--kol-card-border': box.border ? (selected ? 'var(--kol-fg-64)' : box.border) : undefined,
      '--kol-content-hover-bg': hoverBg ?? undefined,
      '--kol-content-hover-border': box.frameHover ?? undefined,
      aspectRatio: box.height || expanded ? undefined : (box.layout !== 'stack' ? r : undefined),
      height: box.height,
      gridColumn: expanded ? 'span 2' : undefined,
      gridRow: expanded ? 'span 2' : undefined,
      /* the grow/shrink between the two states rides the house curve; only a
       * card that CAN expand carries the transition */
      transition: expandedContent != null ? 'all 300ms var(--kol-ease-house)' : undefined,
    },
  }

  /* THE TURNER AROUND THE ROOT (`flip-card`, AppCardWholeFlip): the card is the front face, the back a full face on
   * the card's surface — perspective, preserve-3d, both faces backface-hidden, kol-theme's `[data-back="flip-card"]` */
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
        /* SELECTED HAS TO SHOW (user 2026-09-23: a click in the grid "should select/highlight").
         * `selected` only flipped a border color on the variants that HAVE a border, and the file
         * wall's cards have none — so the prop was true and the card looked untouched. The
         * attribute is the hook; the theme paints it, once, for every variant. */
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

/* ── the record card (`file`, kolbox's FileCard; picked by the `file` prop since plan-2026-11-29-one-set-fold W5) ──────────
 * kolbox's FileCard (Figma `FileCard`; round 4 W13, his card law), carried from apps/kolbox/src/home/FileCard.jsx; its
 * geometry is Figma's file browser card, measured (plan-2026-11-23 W6): the cover 16:9 (167 on Figma's 297 card; the
 * file's thumbnail whole, fitted and centred on oq-08), the 24 mark and buttons 16 in from the cover's corners, the foot
 * 59 with 12 / 16 padding: the file glyph, the name and the meta line 2 under it. Opens on a double click or Enter. kolbox's words, which the
 * default card has no twin for: `file` { id, name, thumb, modified, size, mark: { icon, label } } (`mark.icon` a node, the
 * slot, or a name of your icons; an identity mark's name no longer resolves), `onOpen(file)`,
 * `onDownload(file)` (the download beside the star), `onSettings(file)` (the cog), `onRemove(file)` (the trash under
 * it), `onStar(file)` (the star, lit while `file.starred`), `onMenu(file, event)` (right click); each part drawn only when
 * given. `file.icon` names the foot's glyph (default `file`; a folder card passes `folder`). `media`, a node drawn
 * centred in the cover in place of `file.thumb`; `meta`, a node in place of the foot's second line. The look is kol-theme
 * `.kol-content-card--record`, read from `--kol-card-line` and `--kol-card-cover` (the kolbox theme sets them).
 *
 * SELECT, THEN OPEN (his 2026-12-09, on folio's books: *"single click enters. thats wrong"*): `onSelect(file)` takes the
 * single click and `selected` draws the accent ring; the double click and Enter stay `onOpen`. The star shows on hover,
 * focus and selection, and stays while `file.starred`. `ratio` (`'3 / 4'`, a book's own) makes the CARD that shape: the
 * cover fills it and the foot lies over its bottom edge, solid (his 2026-12-09: *"text part should just overlay the ratio
 * not add to it"*). Without `ratio`: the 16:9 cover with the foot under it.
 * ContentCardRecordCover (kol-fxr 2026-12-09): `file.coverSvg` (an SVG string) is the cover when given, before `file.thumb`;
 * `fit="cover"` fills the cover with the art (default `contain`, the art whole); `file.icon` takes a drawn node (a kind's
 * tile) as well as a glyph name; with `onMenu` (a right-press menu holds them) the foot's cog and bin draw on a coarse
 * pointer only. */

/* "2 hours ago" from a stored time, in the browser's own words; the ISO day */
const RTF_KOLBOX = new Intl.RelativeTimeFormat('en', { numeric: 'always' })
const STEPS_KOLBOX = [['year', 31536e6], ['month', 2592e6], ['week', 6048e5], ['day', 864e5], ['hour', 36e5], ['minute', 6e4], ['second', 1e3]]
export const fileAgo = (t) => {
  if (!t) return ''
  const d = t - Date.now()
  const [unit, ms] = STEPS_KOLBOX.find(([, s]) => Math.abs(d) >= s) ?? STEPS_KOLBOX[STEPS_KOLBOX.length - 1]
  return RTF_KOLBOX.format(Math.round(d / ms), unit)
}
export const fileDay = (t) => (t ? new Date(t).toISOString().slice(0, 10) : '')

function ContentCardRecord({ file, media, meta, onOpen, onSelect, selected = false, ratio, fit = 'contain', onDownload, onStar, onSettings, onRemove, onMenu, accent }) {
  const stop = (fn) => (e) => { e.stopPropagation(); fn(file, e) }
  /* the vector cover when the file has one (sharp at any size), else the saved raster */
  const src = file.coverSvg ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(file.coverSvg)}` : file.thumb
  return (
    <div
      data-accent={accent === 'secondary' ? accent : undefined}
      role="listitem"
      tabIndex={0}
      aria-label={file.name}
      onClick={onSelect ? (e) => onSelect(file, e) : undefined}
      onDoubleClick={() => onOpen?.(file)}
      onKeyDown={(e) => { if (e.key === 'Enter' && e.target === e.currentTarget) onOpen?.(file) }}
      data-selected={selected || undefined}
      onContextMenu={onMenu ? (e) => { e.preventDefault(); onMenu(file, e) } : undefined}
      className={`kol-content-card--record flex cursor-default flex-col overflow-hidden border outline-none ${ratio ? 'relative' : ''}`}
      style={ratio ? { aspectRatio: ratio } : undefined}
      data-file-card={file.id}
    >
      <div className={`kol-content-card-cover min-h-0 shrink-0 ${ratio ? 'absolute inset-0' : 'relative aspect-video'}`} data-file-cover>
        {media != null ? <div className="flex size-full items-center justify-center">{media}</div> : src && <img src={src} alt="" className={`size-full ${fit === 'cover' ? 'object-cover' : 'object-contain'}`} />}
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
          {onStar && <Tooltip label={file.starred ? 'Unstar' : 'Star'}><Button iconOnly={file.starred ? 'star-solid' : 'star'} aria-label="Star" pressed={!!file.starred} onClick={stop(onStar)} onDoubleClick={(e) => e.stopPropagation()} className="kol-content-card-on-panel size-6!" data-file-star /></Tooltip>}
        </span>
      </div>
      <div className={`kol-content-card-foot flex h-[59px] shrink-0 items-center gap-3 border-t px-4 py-3 ${ratio ? 'absolute inset-x-0 bottom-0 bg-inherit' : ''}`}>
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
    </div>
  )
}

/* the old theme words: accepted and nothing; a `file` draws the record card, as `variant="kolbox"` did, else the default
   card (W5, on the retirement ledger). Folio's cover card went to `_tmp/2026-11-29-one-set-fold/ContentCard.pre-w5.jsx`;
   apps/folio draws it itself. */
const THEME_WORDS = ['kolbox']

export default function ContentCard({ variant, ...props }) {
  if (props.file) return <ContentCardRecord {...props} />
  return <ContentCardDefault {...props} variant={THEME_WORDS.includes(variant) ? undefined : variant} />
}
