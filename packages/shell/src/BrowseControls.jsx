import { ButtonGroup, Dropdown, Menu } from '@kolkrabbi/kol-component'

/* taxonomy-ok: molecule, a listing's controls: its filters, its order and grid or list, as data */
/**
 * BrowseControls — A listing's filters, order and view. the one set of browse controls (plan-2026-12-15-browse-alignment
 * 1.1): a filled Dropdown per filter, the sort Dropdown with its "Sort by" and "Order" groups, then the grid or list
 * switch on its track. Data only: the look is KOL's, the same on every page, so it takes no size, tone or variant.
 * An absent `filters`, `sort` or `onView` draws nothing in its place; with none of them it draws nothing.
 *
 *   <BrowseControls filters={[{ id: 'type', label: 'Type', value, options, onChange }]}
 *     sort={{ value, options, onChange, dir, orders: [['asc', 'A-Z'], ['desc', 'Z-A']], onDir }} view={view} onView={setView} />
 *
 * @param {Array}   [filters]  `[{ id, label, value, options, onChange }]`, one filled Dropdown each (`label` its name)
 * @param {Object}  [sort]     `{ value, options, onChange(value), dir, orders, onDir(dir) }`; `orders` `[[dir, label]]`
 *                             fills the Order group, none hides it
 * @param {'grid'|'list'} [view='grid']
 * @param {Function} [onView]  `(view)`, the switch; absent, no switch
 */
export function BrowseControls({ filters = [], sort, view = 'grid', onView }) {
  if (!filters.length && !sort && !onView) return null
  return (
    <div className="flex min-w-0 shrink-0 items-center gap-2 max-md:flex-wrap" data-browse-controls>
      {filters.map((f) => (
        <Dropdown key={f.id} fused={false} tone="primary" size="sm" ariaLabel={f.label} value={f.value} options={f.options} onChange={f.onChange} data-browse-filter={f.id} />
      ))}
      {sort && (
        <Dropdown fused={false} tone="primary" size="sm" ariaLabel="Sort" value={sort.value} options={sort.options}
          menu={({ anchor, open, onClose }) => (
            <Menu anchor={anchor} open={open} onClose={onClose} aria-label="Sort" minWidth={Math.max(160, anchor.current?.offsetWidth ?? 0)} onSelect={(r) => r.run()}
              groups={[
                { title: 'Sort by', rows: sort.options.map((o) => ({ label: o.label, check: o.value === sort.value, run: () => { if (o.value !== sort.value) sort.onChange(o.value) } })) },
                ...(sort.orders?.length ? [{ title: 'Order', rows: sort.orders.map(([d, label]) => ({ label, check: d === sort.dir, run: () => sort.onDir(d) })) }] : []),
              ]} />
          )} />
      )}
      {onView && (
        <ButtonGroup layout="joined" variant="icons" tone="sunken" options={[
          { icon: 'grid', ariaLabel: 'Grid view', pressed: view === 'grid', onPress: () => onView('grid') },
          { icon: 'list-bullet', ariaLabel: 'List view', pressed: view === 'list', onPress: () => onView('list') },
        ]} />
      )}
    </div>
  )
}

/**
 * BrowseBar — A listing's 24 row. the row over a listing (1.1): the `lead` (Trash's tabs) or the `count` at the left,
 * `BrowseControls` at the right. `children` come after the controls (a host's own, until it hands them as data).
 *
 *   <BrowseBar count="12 books" filters={…} sort={…} view={view} onView={setView} />
 *
 * @param {ReactNode} [lead]   the row's left
 * @param {ReactNode} [count]  the row's left, as help text
 * Everything else is BrowseControls'.
 */
export function BrowseBar({ lead, count, children, ...controls }) {
  return (
    <div className="mt-5 flex h-6 shrink-0 items-center justify-end gap-2 pl-8 pr-[34px] max-md:h-auto max-md:flex-wrap max-md:px-4" data-browser-list-row>
      {lead && <div className="mr-auto flex" data-trash-tabs>{lead}</div>}
      {count != null && <span className="kol-ui-help mr-auto text-oq-64" data-browse-count>{count}</span>}
      <BrowseControls {...controls} />
      {children}
    </div>
  )
}
