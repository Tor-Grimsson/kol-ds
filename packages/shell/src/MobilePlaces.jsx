import { PhoneCaption, PhoneListRow } from './PhoneListRow.jsx'

/* taxonomy-ok: organism, an app's places as a mobile list, drawn in a rail from the foot */

const rowsOf = (list, level = 0) => list.flatMap((i) => [{ ...i, level }, ...(i.children && i.open !== false ? rowsOf(i.children, level + 1) : [])])

/**
 * MobilePlaces: An app's places as a list on mobile. Its rows take what HomeRail's take, so an app hands the same data to its rail on
 * the desktop and to this in a rail from the foot.
 *
 * @param {Array}    places        rows, or groups of them `[{ label?, items }]`; a row is `{ id, label, icon, count, selected, onClick, path, disabled, open, children }`, and `children` are its pages, drawn under it unless `open` is false; `keep` on a row that only opens them
 * @param {string}   [currentPath] the open path; a row with that `path` is lit
 * @param {Function} [onNavigate]  `(path)`, a row with a `path` and no `onClick` is pressed
 * @param {Function} [onPicked]    `(row)`, after any press, to close what the list stands in
 */
export default function MobilePlaces({ places = [], currentPath, onNavigate, onPicked }) {
  const groups = places.some((g) => g.items) ? places.map((g) => (g.items ? g : { items: [g] })) : [{ items: places }]
  return (
    <div data-mobile-places>
      {groups.filter((g) => g.items.length > 0).map((g, n) => (
        <div key={g.id ?? g.label ?? n} role="group" aria-label={g.label}>
          {g.label && <PhoneCaption>{g.label}</PhoneCaption>}
          {rowsOf(g.items).map((i) => (
            <PhoneListRow key={i.id ?? i.path ?? i.label} icon={i.icon} label={i.level ? <span style={{ paddingLeft: i.level * 16 }}>{i.label}</span> : i.label} value={i.count} disabled={i.disabled} aria-expanded={i.keep ? i.open !== false : undefined}
              lit={i.selected ?? (i.path != null && i.path === currentPath)}
              onClick={() => { if (i.onClick) i.onClick(); else if (i.path != null) onNavigate?.(i.path); if (!i.keep) onPicked?.(i) }} />
          ))}
        </div>
      ))}
    </div>
  )
}
