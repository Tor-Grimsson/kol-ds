import { IconLoader } from '@kolkrabbi/kol-icons'
import IconGlyph from '../utilities/IconGlyph.jsx'

/* taxonomy-ok: molecule — nests kol-icons's Icon. */

/**
 * TreeRow — One row of a navigation tree. One row of a float tree: glyph · name · count · chevron. (float-everything W8 rows 120 · 122 · 123,
 * 2026-11-04 — style-float--kol-ds-ui 48:3564 tree row, 48:3606 nav item, 48:3904 flyout row.) The navigation rows of the
 * float are one row at four sizes, so the sidebar, its flyout and the drawer read as one list:
 *
 *   xs  26 · glyph 14 · `kol-app-label` (11)  — a drawer's child row
 *   sm  32 · glyph 15 · `kol-app-hint` (12)   — a tree's row, the sidebar's child row
 *   md  34 · glyph 16 · `kol-app-hint` (12)   — a flyout's destination (`FlyoutRow`)
 *   lg  40 · glyph 18 · Inter 13               — the sidebar's nav item
 *
 * On the list radius (`--kol-app-list-r`), 10 in. At rest the name is fg-64 and the glyph oq-64; `active` lifts the
 * row to fg-12 with the emphasis ink (hover fg-04 — his LayerStack board pick C, 2026-11-12) (the selection rule — translucent, so glass shows through); `open` is the parent
 * of the active row: the emphasis ink, no lift. `count` sits right in mono (`kol-app-ruler`, fg-64). A row with
 * `expanded` defined draws the chevron at its end — right when shut, down when open — and `onToggle` is its press.
 *
 * `list` (kolbox's ListRow, a plain prop since plan-2026-11-29-one-set-fold W5): the list's row, below. `variant="kolbox"`
 * and `variant="folio"` are accepted and draw `list` (on the retirement ledger). Folio's own library rows went to
 * `_tmp/2026-11-29-one-set-fold/TreeRow.pre-w5.jsx`; apps/folio draws them itself.
 *
 * @param {boolean}   [list]      the list's row (below)
 * @param {'xs'|'sm'|'md'|'lg'} [size='sm']
 * @param {string}    [icon]
 * @param {ReactNode} label
 * @param {ReactNode} [count]
 * @param {boolean}   [active]
 * @param {boolean}   [open]      the active row's parent — bright, not lifted
 * @param {boolean}   [expanded]  defined → the chevron; true = down
 * @param {Function}  [onToggle]  the chevron's press (else the row's own)
 * @param {number}    [depth=0]   indent, 16 per level
 * @param {string}    [href]      renders an anchor
 * @param {Function}  [onClick]
 * @param {ReactNode} [trailing]  controls at the end (LayerRow's eye and lock)
 * @param {ReactNode} [leading]   `list` only: a control before the name (a 20 IconToggle), the name 28 in
 * @param {string}    [className]
 */
export const TREE_ROW = {
  xs: { h: 'h-[26px]', ic: 14, type: 'kol-app-label' },
  sm: { h: 'h-8', ic: 15, type: 'kol-app-hint' },
  md: { h: 'h-[34px]', ic: 16, type: 'kol-app-hint' },
  lg: { h: 'h-10', ic: 18, type: 'font-[family-name:var(--kol-font-family-sans)] text-[13px] leading-[18px]' },
}

function TreeRowDefault({ size = 'sm', icon, label, count, active = false, open = false, expanded, onToggle, depth = 0, href, onClick, trailing, className = '', ...rest }) {
  const S = TREE_ROW[size] ?? TREE_ROW.sm
  const bright = active || open
  const Tag = href ? 'a' : 'button'
  const toggle = expanded !== undefined && (
    <span
      role={onToggle ? 'button' : undefined}
      aria-label={onToggle ? (expanded ? 'Collapse' : 'Expand') : undefined}
      onClick={onToggle ? (e) => { e.preventDefault(); e.stopPropagation(); onToggle() } : undefined}
      className="inline-flex shrink-0 text-oq-64"
    >
      <IconLoader name={expanded ? 'chevron-down' : 'chevron-right'} size={12} />
    </span>
  )
  return (
    <Tag
      {...(href ? { href } : { type: 'button' })}
      onClick={onClick ?? (expanded !== undefined && !href ? onToggle : undefined)}
      aria-current={active ? 'page' : undefined}
      aria-expanded={expanded}
      className={`group flex w-full ${S.h} shrink-0 items-center gap-2.5 rounded-[var(--kol-app-list-r)] pr-2.5 text-left no-underline cursor-pointer focus-visible:outline-none focus-visible:shadow-[var(--kol-app-focus)] ${active ? 'bg-ui-field-strong' : 'hover:bg-ui-field'} ${className}`.trim()}
      style={{ paddingLeft: 10 + depth * 16 }}
      {...rest}
    >
      {icon && <IconLoader name={icon} size={S.ic} className={`shrink-0 ${bright ? 'text-oq-96' : 'text-oq-64 group-hover:text-oq-96'}`} />}
      <span className={`${S.type} min-w-0 flex-1 truncate ${bright ? 'text-fg-emphasis' : 'text-body group-hover:text-fg-emphasis'}`}>{label}</span>
      {count != null && <span className="kol-app-ruler shrink-0 tabular-nums text-body">{count}</span>}
      {trailing}
      {toggle}
    </Tag>
  )
}

/* `list` (kolbox's ListRow, the file's ListRow 27:9332, carried from apps/kolbox/src/ui/ListRow.jsx; a plain prop since
 * plan-2026-11-29-one-set-fold W5). Its four rows are `size`: xs 24 (the plain row, 8 in, a 16 glyph), sm 28 (HomeRail's
 * row, a 20 glyph, 6 in), md 30 (the Styles rows, 6 in), lg 40 (the search modal's result, a 20 glyph, 12 in). `active`
 * is the field fill (`--kol-tree-row-field`). `tree` is a 32 row (Figma's layer row) with a 36 lead (the 12 chevron at
 * its left, the 16 type glyph at its right), 8 in, and 24 of indent per `depth`; `expanded` turns the chevron, and a row
 * with no children (`expanded` undefined) keeps its place empty. `onToggle` makes the chevron its own target (the row's
 * click still selects). `dimmed`: the lead and label at 40%. A folder row (`expanded` defined) or a link row (`href`) of
 * a caller that does not say `tree` is drawn on the tree lead, the folder's press its toggle; `href` makes the row a link
 * through `linkComponent` (a router's Link, given `to`; else an anchor); `count` (when the caller does not say `tree`)
 * sits at the right in the meta role. Glyphs are your icons by the set's name (IconGlyph). Other props land on the
 * row's button. Its look is kol-theme `.kol-tree-row--list`, read from `--kol-tree-row-*` (the kolbox theme sets them);
 * `kol-tree-row--kolbox` rides along on the row as a hook for kol-fxr's own CSS (on the retirement ledger). `leading` (a
 * control before the name, the type lab's eye, TreeRowListLeadingSlot kol-fxr 2026-12-04): drawn beside the row's button, 4 in,
 * the name 28 in; the row is then wrapped in a div and `className` and other props stay on the button. */
const TREE_ROW_LIST = {
  xs: { row: 'h-6 gap-2', bar: 'before:absolute before:top-1/2 before:-translate-y-1/2 before:left-0 before:h-3.5 before:w-0.5 before:rounded-xs', icon: 16, pad: 'var(--kol-spacing-2)' },
  sm: { row: 'relative h-7 gap-2.5', bar: 'before:absolute before:top-1.75 before:left-0 before:h-3.5 before:w-0.5', icon: 18, pad: '6px' },
  lg: { row: 'h-10 gap-3', bar: '', icon: 20, pad: 'var(--kol-spacing-3)' },
  md: { row: 'h-7.5 gap-2', bar: '', icon: 16, pad: '6px' },
}
function TreeRowList({ size = 'xs', icon, label, depth = 0, tree: treeProp = false, expanded, onToggle, active = false, dimmed = false, disabled = false, onClick, trailing, leading, count, href, linkComponent: Link = 'a', className = '', ...rest }) {
  const v = TREE_ROW_LIST[size] ?? TREE_ROW_LIST.xs
  const implied = !treeProp && (expanded !== undefined || href != null)
  const tree = treeProp || implied
  const Tag = href != null ? Link : 'button'
  const own = href != null ? (Link === 'a' ? { href } : { to: href }) : { type: 'button', disabled }
  const row = (
    <Tag
      {...own}
      aria-current={active || undefined}
      aria-expanded={tree && expanded !== undefined ? expanded : undefined}
      onClick={onClick ?? (implied && expanded !== undefined ? onToggle : undefined)}
      className={`kol-tree-row--list kol-tree-row--list-${size} kol-tree-row--kolbox kol-tree-row--type-${tree ? 'xs' : size}${active ? ` is-active ${v.bar}` : ''} relative flex w-full min-w-0 shrink-0 items-center ${tree ? 'h-8 gap-2' : v.row} pr-2 text-left outline-none focus-visible:outline-solid focus-visible:outline-1 disabled:opacity-40 ${className}`.trim()}
      style={{ paddingLeft: `calc(${leading != null ? '28px' : tree ? 'var(--kol-spacing-2)' : v.pad} + ${depth} * var(--kol-spacing-6))` }}
      {...rest}
    >
      {tree ? (
        <span className={`relative h-4 w-9 shrink-0 ${dimmed ? 'opacity-40' : ''}`}>
          {expanded !== undefined && (onToggle ? (
            <span
              role="button"
              aria-label={expanded ? 'Collapse' : 'Expand'}
              aria-expanded={expanded}
              onClick={(e) => { e.stopPropagation(); onToggle() }}
              onDoubleClick={(e) => e.stopPropagation()}
              className="kol-tree-row-toggle absolute -top-0.5 -left-1 flex size-5 items-center justify-center"
            >
              <IconGlyph name={expanded ? 'chevron-down' : 'chevron-right'} />
            </span>
          ) : <IconGlyph name={expanded ? 'chevron-down' : 'chevron-right'} className="absolute top-0.5 left-0" />)}
          {icon && <IconGlyph name={icon} className="kol-tree-row-type absolute top-0 right-0" />}
        </span>
      ) : icon && <IconGlyph name={icon} size={v.icon} className={size === 'sm' && !active ? 'kol-tree-row-icon--muted' : ''} />}
      <span className={`min-w-0 flex-1 truncate ${dimmed ? 'opacity-40' : ''}`}>{label}</span>
      {!treeProp && count != null && <span className="kol-tree-row-count--list shrink-0 tabular-nums">{count}</span>}
      {trailing}
    </Tag>
  )
  if (leading == null) return row
  /* the leading control sits beside the row's button, never inside it (a button in a button), 4 in, over the row's 28 */
  return (
    <div className="relative flex w-full min-w-0 shrink-0">
      {row}
      <span className="absolute inset-y-0 flex items-center" style={{ left: `calc(var(--kol-spacing-1) + ${depth} * var(--kol-spacing-6))` }}>{leading}</span>
    </div>
  )
}
/* the old theme words: accepted, they draw `list` (W5, on the retirement ledger) */
const THEME_WORDS = ['kolbox', 'folio']

export default function TreeRow({ accent, list = false, variant, ...props }) {
  if (accent === 'secondary') props['data-accent'] = accent
  return list || THEME_WORDS.includes(variant) ? <TreeRowList {...props} /> : <TreeRowDefault {...props} />
}
