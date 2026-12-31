import ButtonBase from '../atoms/ButtonBase.jsx'
import IconGlyph from '../utilities/IconGlyph.jsx'

/**
 * TreeRow: One row of a tree. Its icon, its name, a count, and the arrow that opens its children.
 *
 * The arrow stands beside the pressed area, so a row is picked without opening it. Tree draws these rows from a list.
 * The arrow stands 8 before the icon at every depth. A Rail's groups that fold, two levels at most, are a NavGroup.
 *
 * @param {ReactNode}           label             the name
 * @param {string|ReactNode}    [icon]            an icon before the name, by name or your own at 16
 * @param {'xs'|'sm'|'md'|'lg'|'xl'} [size='xs']  24, 28, 32, 40 or 48 high; a row with an arrow and no size is 32. 48 is a row of
 *                                                a list of files, its name 12 after its icon
 * @param {ReactNode}           [count]           a number at the right
 * @param {boolean}             [active=false]    the row you are on
 * @param {boolean}             [expanded]        set, the row has children and an arrow; true when they show
 * @param {Function}            [onToggle]        the arrow is pressed; unset, the arrow is drawn and the row opens on its press
 * @param {number}              [depth=0]         how deep in the tree, 24 a step
 * @param {boolean}             [tree=false]      keeps the arrow's place on a row without one, so the icons line up
 * @param {string}              [href]            the row is a link
 * @param {ElementType}         [linkComponent]   a router's Link, given `to` in place of `href`
 * @param {Function}            [onClick]         the row is pressed
 * @param {ReactNode}           [leading]         a control before the name, beside the row
 * @param {ReactNode}           [trailing]        text at the end, inside the row
 * @param {boolean}             [dimmed=false]    the name and icon faded, for a hidden layer
 * @param {boolean}             [disabled=false]  cannot be pressed
 * @param {string}              [className]       extra classes on the row
 */
export const TREE_ROW = {
  xs: { h: 'h-6', icon: 16, gap: 'gap-2', lead: 'var(--kol-spacing-2)' },
  sm: { h: 'h-7', icon: 16, gap: 'gap-2', lead: 'var(--kol-spacing-2)' },
  md: { h: 'h-8', icon: 16, gap: 'gap-2', lead: 'var(--kol-spacing-2)' },
  lg: { h: 'h-10', icon: 20, gap: 'gap-3', lead: 'var(--kol-spacing-3)' },
  xl: { h: 'h-12', icon: 16, gap: 'gap-3', lead: 'var(--kol-spacing-3)' },
}

const OUT = 'ml-[calc(var(--kol-rail-row-out,0px)*-1)] w-[calc(100%+var(--kol-rail-row-out,0px)+var(--kol-rail-row-out-end,0px))]'

export default function TreeRow({ size, icon, label, count, active = false, expanded, onToggle, depth = 0, tree = false, href, linkComponent, onClick, leading, trailing, dimmed = false, disabled = false, className = '', style, list, variant, open, ...rest }) {
  const branch = expanded !== undefined
  const slot = tree || branch
  const key = size ?? (slot ? 'md' : 'xs')
  const S = TREE_ROW[key] ?? TREE_ROW.xs
  const indent = style?.paddingLeft ?? `calc(${leading != null ? '28px' : S.lead} + ${depth} * var(--kol-spacing-6))`
  const arrow = branch && onToggle
  const hangs = style?.paddingLeft == null
  const width = hangs ? OUT : 'w-full'
  const alone = !arrow && leading == null
  const chevron = <IconGlyph name="chevron-right" className={`kol-rail-chevron kol-tree-row-chevron ${expanded ? 'rotate-90' : ''}`} />
  const faded = dimmed ? 'opacity-40' : ''
  const row = (
    <ButtonBase
      href={href}
      linkComponent={linkComponent}
      disabled={disabled}
      hover={!active}
      aria-current={active || undefined}
      aria-expanded={branch && !arrow ? expanded : undefined}
      onClick={onClick ?? (branch ? onToggle : undefined)}
      className={`kol-tree-row kol-tree-row--list kol-tree-row--list-${key} kol-tree-row--kolbox${active ? ' is-active' : ''} relative flex ${alone ? width : 'w-full'} min-w-0 shrink-0 items-center ${S.h} ${S.gap} pr-2 text-left ${className}`.trim()}
      style={{ ...style, paddingLeft: indent }}
      {...rest}
    >
      {slot ? (
        <span className={`relative h-4 w-9 shrink-0 ${hangs && !icon ? 'in-[.kol-section--rail]:w-3' : ''} ${faded}`}>
          {branch && !arrow && <span className="absolute top-0.5 left-0 flex">{chevron}</span>}
          {typeof icon === 'string' ? <IconGlyph name={icon} className="kol-tree-row-type absolute top-0 right-0" /> : icon && <span className="absolute top-0 right-0 flex size-4 overflow-hidden rounded-(--kol-radius-4)">{icon}</span>}
        </span>
      ) : typeof icon === 'string' ? <IconGlyph name={icon} size={S.icon} className={`kol-tree-row-type ${faded}`} /> : icon}
      <span className={`min-w-0 flex-1 truncate ${faded}`}>{label}</span>
      {count != null && <span className="kol-tree-row-count--list shrink-0 tabular-nums">{count}</span>}
      {trailing}
    </ButtonBase>
  )
  if (alone) return row
  return (
    <div className={`kol-tree-row-line relative flex ${width} min-w-0 shrink-0`}>
      {row}
      {arrow && (
        <span className={`pointer-events-none absolute inset-y-0 flex items-center ${faded}`} style={{ left: indent }}>
          <ButtonBase
            aria-label={expanded ? 'Collapse' : 'Expand'}
            aria-expanded={expanded}
            onClick={(e) => { e.stopPropagation(); onToggle() }}
            onDoubleClick={(e) => e.stopPropagation()}
            className="kol-tree-row-toggle pointer-events-auto relative -left-1 flex size-5 items-center justify-center"
          >
            {chevron}
          </ButtonBase>
        </span>
      )}
      {leading != null && <span className="absolute inset-y-0 flex items-center" style={{ left: `calc(var(--kol-spacing-1) + ${depth} * var(--kol-spacing-6))` }}>{leading}</span>}
    </div>
  )
}
