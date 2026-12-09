import { IconLoader } from '@kolkrabbi/kol-icons'

/* taxonomy-ok: molecule — nests kol-icons's Icon. */
/**
 * NavRow — a row you go somewhere from: a Rail's places (a library's All books, its shelves; an app's Recents). Not a
 * tree's row (TreeRow): the place on screen is lit in the selected fill (`--kol-ui-selected`, Figma's selected tile under
 * kolbox), never the hover's field fill, so where you are never reads as a hover that stuck. From kol-fxr's own NavRow
 * (Home's rail, measured on Figma's file browser): a 28 row, radius 4, the 18 glyph 7 in and 11 to the label, the glyph
 * and label in the full ink, the UI text, a count in the meta role at the right. The look is `.kol-nav-row`.
 *
 * @param {'sm'|'xs'} [size]     sm (default) the place row above; xs a list's row (fxr's xs, 2026-12-06): 24 high, the 16 glyph
 *                                8 in and 8 to the label (MediaPicker's folders and files)
 * @param {string|ReactNode} [icon]  a kol-icons name, or a drawn glyph (a consumer's own mark; kol-workshop's rail, 2026-12-09)
 * @param {string}    [as]        the row's element when it is neither a link nor a button: `div` for a row that holds
 *                                its own link and is given `role="button"` by its caller (kol-workshop's RailSection)
 * @param {ReactNode} label
 * @param {boolean}   [selected]  the place on screen: the selected fill and `aria-current="page"`
 * @param {string}    [iconColor] the glyph in that colour (a folder's own; kol-fxr's, plan-2026-12-06-media-kolbox 10.1)
 * @param {boolean}   [lit]       files are dragged over it: the field fill (`.is-lit`; kol-fxr's)
 * @param {ReactNode} [count]     at the right, mono meta, muted
 * @param {ReactNode} [trailing]  after the count (a folder's chevron, a file's size)
 * @param {string}    [href]      the row is a link (through `linkComponent`, given `to`; else an anchor)
 * @param {Function}  [linkComponent]  a router's Link
 * @param {Function}  [onClick]
 * @param {boolean}   [disabled]
 * @param {string}    [className]
 */
const SIZE = { sm: { row: 'h-[var(--kol-rail-row-h)] gap-[11px] pl-[7px]', icon: 18 }, xs: { row: 'h-6 gap-2 pl-2', icon: 16 } }

export default function NavRow({ as, size = 'sm', icon, iconColor, label, selected = false, lit = false, count, trailing, href, linkComponent: Link = 'a', onClick, disabled = false, className = '', ...rest }) {
  const Tag = as ?? (href != null ? Link : 'button')
  const own = as ? {} : href != null ? (Link === 'a' ? { href } : { to: href }) : { type: 'button', disabled }
  const v = SIZE[size] ?? SIZE.sm
  return (
    <Tag {...own} {...rest} aria-current={selected ? 'page' : undefined} onClick={onClick}
      className={`kol-nav-row flex ${v.row} w-full min-w-0 shrink-0 items-center pr-2 text-left antialiased disabled:opacity-40 ${selected ? 'is-selected' : ''} ${lit && !selected ? 'is-lit' : ''} ${className}`.trim()}>
      {/* a chevron fills its whole 24 box where the other row glyphs sit inside it, so at the row's size it read twice
        * as big (his review 2026-12-09, folio's back row: "chevron is huge??"). It draws at the app's small chevron,
        * centred in the row's icon column, so the label stays where every row's does */}
      {icon && typeof icon !== 'string' ? icon : icon && /^chevrons?-/.test(icon) ? <span className="flex shrink-0 items-center justify-center" style={{ width: v.icon, height: v.icon, color: iconColor }}><IconLoader name={icon} size="var(--kol-app-chev-sm)" /></span>
        : icon && (iconColor ? <span className="flex" style={{ color: iconColor }}><IconLoader name={icon} size={v.icon} /></span> : <IconLoader name={icon} size={v.icon} />)}
      <span className="min-w-0 flex-1 truncate">{label}</span>
      {count != null && <span className="kol-nav-row-count shrink-0 tabular-nums">{count}</span>}
      {trailing}
    </Tag>
  )
}
