import { cloneElement, isValidElement, useEffect, useRef, useState } from 'react'
import AssetPlaceholder from '../utilities/AssetPlaceholder.jsx'

/**
 * ContentMedia — the media slot of the content-card system.
 *
 * Ratio is the only knob (`fit` was cut 2026-08-15 — a card image covers,
 * full stop). No children → AssetPlaceholder at the same ratio, so a card
 * with no media is visibly flagged, never collapsed.
 *
 * `ratio` is a FREE prop (06-content-card-system.md §4 — the A4 question is
 * open; nothing hardcodes a ratio). The ruled per-variant defaults live in
 * ContentCard/ContentRow, not here.
 *
 * `radius` (2026-08-15 user ruling): OFF when the host frame already clips its
 * own corners. A card that clips and a media slot that rounds are two radii on
 * one edge — the visible double-round. ContentCard turns it off for its framed
 * variants; the ROW keeps it, because a row does not clip.
 *
 * `fit` (2026-08-15) — `cover` crops to fill, which is right for a photograph
 * and wrong for a diagram or a screenshot, where the crop eats the content.
 * `natural` and `compact` are GridCard's `previewFit` under the family's name
 * — AS GRIDCARD DREW THEM (CatalogPageMonitorParity, kol-monitor 2026-08-27):
 * the image at 50 % / 30 % of its own pixels, anchored top-left, clipped by the
 * box (`.kol-shell-card-preview--natural/--compact` in kol-theme, verbatim). A
 * rack preview reads its modules at the top-left and the rest runs off the
 * card. Until 0.108.0 they were contain / contain-at-70 % — the whole rack
 * small in the middle, rejected on sight against the original; no consumer was
 * on that meaning. `cover` stays the default — every card in the family today
 * is a photograph.
 *
 * THREE separate edge treatments, because the shipped components use three:
 *
 *   frame   a TINTED box + border UNDER the media — article's card media is
 *           `bg-ui-field border-ui-line`, and the tint shows wherever a 16/9 thumb
 *           does not fill its box
 *   border  border ONLY, no tint — WorkListItem's thumb is `border-ui-line` over
 *           a full-bleed image, where a tint would never be seen anyway and
 *           painting one is just a wrong value nobody notices
 *   ring    an inset hairline OVER the artwork — how a print card keeps a light
 *           image from bleeding into a light page
 *
 * `bg` tints without any border — ListingCard's row thumb is `bg-ui-field-strong` bare.
 * They compose; a frame behind a full-bleed cover image is invisible, a ring
 * over one is the only thing you see.
 *
 * NOT here, deliberately: `loading="lazy"` and the fade-on-load. The media is
 * consumer-INJECTED — the real `<img>` is theirs — so lazy is one attribute on
 * their own element, and taking it over would mean cloneElement'ing a node the
 * family does not own to attach an onLoad it cannot guarantee fires (a cached
 * image never does). Reaching into someone else's element to animate it is the
 * kind of magic that breaks silently a year later.
 *
 * @param {string}    ratio     CSS aspect-ratio, e.g. '1 / 1', '16 / 9', '1 / 1.41421'
 * @param {boolean}   radius    round the media's own corners (default true)
 * @param {string}    fit       cover | natural | compact — how the child sits in the box
 * @param {boolean}   frame     tinted box + border UNDER the media
 * @param {boolean}   border    border only, no tint
 * @param {string}    bg        tint only, no border — a raw token value
 * @param {string}    borderHover  border color on hover (article's fg-16 step)
 * @param {boolean}   ring      hairline border OVER the media, inset
 * @param {boolean|'hero'} zoom  the artwork creeps up inside its frame on the
 *                            card's hover — 1.06; `'hero'` = the hero step, 1.02
 *                            (StackCardHover, 2026-08-27) — same pixel travel on a
 *                            ~1500px thumb as 1.06 on a 500px one. Was:
 *                              CARD's hover — image-led variants only
 * @param {boolean}   fillHeight  size from the HEIGHT instead of the width: the
 *                              media fills its parent's height and its width
 *                              follows the ratio. What every ROW wants — a
 *                              thumb sized off the row's own height keeps the
 *                              row's rhythm, where a fixed width leaves it
 *                              floating in a tall row.
 * @param {boolean}   fade      an <img> child fades in on load (500ms, house curve) and
 *                              takes loading="lazy" — PrintGridCard's move (2026-08-27)
 * @param {ReactNode} children  the real media — ANY element: the zoom scales the wrapper's child
 *                              whatever it is (CatalogCardFrameAndZoom, 2026-08-28 — a glyph on a
 *                              specimen plate got the class and no motion while the rule named img/video)
 */
const FIT = {
  /* a consumer WRAPPER div fills the frame as an img/video does (ColumnBrowser round, 2026-08-27 — kol-r2b2's wrapped thumb fell back to the image's intrinsic size) */
  cover:   '[&>img]:h-full [&>img]:w-full [&>img]:object-cover [&>video]:h-full [&>video]:w-full [&>video]:object-cover [&>div]:h-full [&>div]:w-full',
  /* GridCard's previewFit, verbatim: `img { max-width: none; transform: scale(.5 | .3); transform-origin: top left }` */
  /* the ANCHOR is the consumer's (ContentMediaFocusBinding, kol-monitor 2026-08-27 — user: "make it
   * so that the focus can be set per repo"): `--kol-media-focus`, bound once on a consumer's :root,
   * pins the fit AND the hover zoom (kol-theme `.kol-media-zoom`, same token) — the two share
   * `transform-origin`. Unset = today's values: top left here, center on the zoom. */
  natural: '[&>img]:max-w-none [&>img]:scale-50 [&>img]:origin-[var(--kol-media-focus,top_left)]',
  compact: '[&>img]:max-w-none [&>img]:scale-[.3] [&>img]:origin-[var(--kol-media-focus,top_left)]',
}

/* the fade: the child <img> is cloned with loading="lazy" and `kol-media-fade`,
 * flips to `is-loaded` on load — or at once when the browser already has it
 * (`complete`), since a cached image never fires onLoad after mount */
function FadeImg({ img }) {
  const ref = useRef(null)
  const [loaded, setLoaded] = useState(false)
  useEffect(() => { if (ref.current?.complete) setLoaded(true) }, [])
  return cloneElement(img, {
    ref,
    loading: img.props.loading ?? 'lazy',
    className: `${img.props.className ?? ''} kol-media-fade ${loaded ? 'is-loaded' : ''}`.replace(/\s+/g, ' ').trim(),
    onLoad: (e) => { setLoaded(true); img.props.onLoad?.(e) },
  })
}
const withFade = (children) => (isValidElement(children) && children.type === 'img' ? <FadeImg img={children} /> : children)

export default function ContentMedia({
  ratio = '1 / 1',
  radius = true,
  fit = 'cover',
  frame = false,
  border = false,
  bg,
  borderHover,
  ring = false,
  zoom = false,
  fillHeight = false,
  fade = false,
  children,
  className = '',
}) {
  if (children == null) {
    return <AssetPlaceholder radius={radius} aspectRatio={ratio ?? undefined} className={ratio == null ? `h-full ${className}` : className} />
  }
  const round = radius ? 'rounded-[var(--kol-radius-4)]' : ''
  return (
    <div
      className={`relative ${fillHeight ? 'h-full w-auto' : 'w-full'} overflow-hidden ${round} ${FIT[fit] ?? FIT.cover} ${frame ? 'bg-ui-field border border-ui-line' : ''} ${border ? 'border border-ui-line' : ''} ${zoom ? `kol-media-zoom${zoom === 'hero' ? ' is-hero' : ''}` : ''} ${borderHover ? 'transition-colors hover:border-ui-line' : ''} ${ratio == null ? 'h-full' : ''} ${className}`.trim()}
      style={{ ...(ratio != null ? { aspectRatio: ratio } : null), background: bg }}
    >
      {fade ? withFade(children) : children}
      {/* OVER the artwork, and inert — a hairline that must not eat the click
        * the card above it is listening for. */}
      {ring && <div className={`kol-media-ring pointer-events-none absolute inset-0 border border-ui-line ${round}`} />}
    </div>
  )
}
