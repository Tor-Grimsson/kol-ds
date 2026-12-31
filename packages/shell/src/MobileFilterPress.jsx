import MobilePicker from './MobilePicker.jsx'

/* taxonomy-ok: organism, one press on mobile for a list's filters and order, which open in a rail */

const wordsOf = (options) => options.map(({ value, label }) => ({ value, label }))

export default function MobileFilterPress({ filters = [], sort }) {
  if (!filters.length && !sort) return null
  const groups = [
    ...filters.map((f) => ({ title: f.label, options: wordsOf(f.options), value: f.value, onPick: f.onChange })),
    ...(sort ? [{ title: 'Sort by', options: wordsOf(sort.options), value: sort.value, onPick: (v) => { if (v !== sort.value) sort.onChange(v) } }] : []),
    ...(sort?.orders?.length ? [{ title: 'Order', options: sort.orders.map(([value, label]) => ({ value, label })), value: sort.dir, onPick: sort.onDir }] : []),
  ]
  return <MobilePicker icon="filter" label="Filter and sort" groups={groups} data-home-filter />
}
