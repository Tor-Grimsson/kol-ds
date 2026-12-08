/* taxonomy-ok: molecule — lays out a caller's preview node and a name; its one DS part is the touch `···`. */
import RowMenuButton from './RowMenuButton.jsx'
import '../utilities/keyTravel.js'

/**
 * MediaTile — One file in the grid view. one file in the grid view, Finder's icon view (user 2026-09-23: *"skip the container
 * card, just show the title and preview, give it hilight focus state … we are fighting the card
 * component"*). The grid borrowed `ContentCard` from the content-filters set — a card with a date,
 * a size and two buttons — so the one view of files that should read like the other two carried
 * a different item. This is the rows' and columns' item at tile size: a preview and a name.
 *
 * Selected: a rounded wash behind the preview and the name on a pill — the two marks Finder uses.
 * The verbs live where they live in the other views: the right-click menu and the Quick Look
 * header. `data-marquee-key` makes it a drag-select target like a row.
 *
 * @param {ReactNode} preview   the file's picture — the caller's image or `KindPreview fit="tile"`
 * @param {string}    name      the file's name
 * @param {boolean}   selected
 * @param {string}    markKey   the key the marquee reports
 * @param {'pick'}    [variant] `pick` (MediaTilePickVariant, kol-fxr 2026-12-03): a tile pressed once to pick (an asset, a
 *                              logo, a preset, a slide), a different job from a file's tile: a real `<button>` with
 *                              `aria-pressed`, no second-press open, no more button, no marquee; the picture fills a square,
 *                              the caption (`name`, optional) sits left on one line. Hover the field, picked the accent tint
 *                              with the caption in the accent (kol-theme `.kol-media-tile-pick`)
 * @param {boolean}   [disabled] `pick` only
 * @param {string}    [aspect='1/1'] `pick`: the picture's aspect as a CSS ratio ('16/9', '3/2'); the picture is never cropped
 *                              to a square it was not drawn for (MediaTilePickAspectAndName, kol-fxr 2026-12-03)
 * @param {boolean}   [nameWrap] `pick`: the caption on up to two lines instead of one
 * @param {boolean}   [nameInside] `pick`: the caption drawn inside the picture's box, nothing under it (the type
 *                              lab's 40 square glyph tile); the box is a centred column, the picture at its own size
 *                              and the caption under it (MediaTileNameInsideColumn, kol-fxr 2026-12-03)
 *                              Other props (`aria-label`, `title`, `data-*`) land on the pick tile's button.
 */
export default function MediaTile({ preview, name, selected = false, markKey, onClick, onDoubleClick, onContextMenu, variant, disabled, aspect = '1/1', nameWrap = false, nameInside = false, className = '', ...rest }) {
  if (variant === 'pick') {
    const caption = name != null && <span className={`kol-media-tile-pick-name ${nameWrap ? 'line-clamp-2' : 'truncate'} ${nameInside ? 'text-center' : 'px-1'}`}>{name}</span>
    return (
      <button type="button" aria-pressed={selected} disabled={disabled} onClick={onClick} onContextMenu={onContextMenu} {...rest}
        className={`kol-media-tile-pick${selected ? ' is-selected' : ''} flex min-w-0 cursor-pointer flex-col gap-1 rounded-[var(--kol-radius-4)] border-0 p-1 text-left ${className}`.trim()}>
        <span className={`${nameInside ? 'flex flex-col items-center justify-center gap-1' : 'block'} w-full overflow-hidden rounded-[var(--kol-radius-4)] [&>img]:size-full [&>img]:object-cover`} style={{ aspectRatio: aspect }}>{preview}{nameInside && caption}</span>
        {!nameInside && caption}
      </button>
    )
  }
  return (
    <div className={`kol-media-tile-item relative ${className}`.trim()} data-selected={selected || undefined} data-marquee-key={markKey}
      role="button" tabIndex={0} aria-pressed={selected}
      /* THE SECOND CLICK OPENS (kol-client-olina 2026-09-23: double-click on a folder tile did nothing).
       * The browser counted the double click (`detail: 2`) and never fired `dblclick` on a folder tile,
       * so the open hung off an event that did not arrive. The click's own count is the signal. */
      onClick={(e) => { if (e.detail === 2 && onDoubleClick) { onDoubleClick(e); return } onClick?.(e) }}
      onContextMenu={onContextMenu}
      onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); onDoubleClick?.(e) } }}>
      <div className="kol-media-tile-thumb">{preview}</div>
      <span className="kol-media-tile-name kol-item-name">{name}</span>
      <RowMenuButton variant="grey" onOpen={onContextMenu} className="absolute top-1 right-1" />
    </div>
  )
}
