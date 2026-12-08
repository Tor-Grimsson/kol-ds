/**
 * TocRow — One entry of a numbered contents list. One entry of a numbered contents list: `01 · First interlude` (float-everything W8 row 121, 2026-11-04 —
 * style-float--kol-ds-ui 48:3582). 32 tall on the list radius, 12 in: the number in mono (`kol-app-ruler`, fg-64, two
 * digits), 16 off it the title in `kol-app-hint`. `current` is where the reader is: the row lifts to fg-16 and the
 * title takes the emphasis ink (`aria-current="location"`); the rest sit at fg-64 and brighten under the pointer.
 * `DocsToc` draws its list from these.
 *
 * @param {number|string} [number]  padded to two digits when a number
 * @param {ReactNode}     label
 * @param {boolean}       [current]
 * @param {string}        [href]
 * @param {ElementType}   [linkComponent]  a router's Link for `href` (it gets `to`); default `a`
 * @param {Function}      [onClick]
 * @param {string}        [className]
 */
export default function TocRow({ number, label, current = false, href, linkComponent, onClick, className = '' }) {
  const Tag = href ? (linkComponent ?? 'a') : 'button'
  const n = typeof number === 'number' ? String(number).padStart(2, '0') : number
  return (
    <Tag
      {...(href ? (Tag === 'a' ? { href } : { to: href }) : { type: 'button' })}
      onClick={onClick}
      aria-current={current ? 'location' : undefined}
      className={`group flex h-8 w-full items-center gap-4 rounded-[var(--kol-app-list-r)] px-3 text-left no-underline cursor-pointer focus-visible:outline-none focus-visible:shadow-[var(--kol-app-focus)] ${current ? 'bg-ui-field-strong' : 'hover:bg-ui-field'} ${className}`.trim()}
    >
      {n != null && <span className="kol-app-ruler w-4 shrink-0 tabular-nums text-body">{n}</span>}
      <span className={`kol-app-hint min-w-0 flex-1 truncate ${current ? 'text-fg-emphasis' : 'text-body group-hover:text-fg-emphasis'}`}>{label}</span>
    </Tag>
  )
}
