import { useMemo, useState } from 'react'
import { Input, Menu, MenuTrigger, Pagination, Table } from '@kolkrabbi/kol-component'

export const title = 'Data table'
export const text = 'The table in its box with a row over it and a row under it: `toolbar` holds a filter and a Columns menu, `foot` the count and the pages. `selection` adds the checkbox column, a column of `type: "actions"` the menu at a row\'s end, `hidden` leaves columns out. You hold the rows and pass them in.'
export const height = 480

const PAYMENTS = [
  { id: 'p1', status: 'Paid', email: 'asta@example.com', amount: 316 },
  { id: 'p2', status: 'Paid', email: 'bjorn@example.com', amount: 242 },
  { id: 'p3', status: 'Waiting', email: 'dagny@example.com', amount: 837 },
  { id: 'p4', status: 'Paid', email: 'einar@example.com', amount: 874 },
  { id: 'p5', status: 'Failed', email: 'freya@example.com', amount: 721 },
  { id: 'p6', status: 'Waiting', email: 'gunnar@example.com', amount: 158 },
  { id: 'p7', status: 'Paid', email: 'hilde@example.com', amount: 489 },
  { id: 'p8', status: 'Failed', email: 'ivar@example.com', amount: 95 },
  { id: 'p9', status: 'Paid', email: 'jorunn@example.com', amount: 630 },
  { id: 'p10', status: 'Paid', email: 'knut@example.com', amount: 412 },
  { id: 'p11', status: 'Waiting', email: 'liv@example.com', amount: 267 },
  { id: 'p12', status: 'Paid', email: 'magnus@example.com', amount: 548 },
]

const PER_PAGE = 5
const HIDEABLE = [{ key: 'status', label: 'Status' }, { key: 'email', label: 'Email' }, { key: 'amount', label: 'Amount' }]

const COLUMNS = [
  { header: 'Status', accessor: 'status' },
  { header: 'Email', accessor: 'email', sortable: true },
  { header: 'Amount', accessor: 'amount', sortable: true, align: 'right', render: (r) => `${r.amount.toFixed(2)} kr` },
  { type: 'actions', accessor: 'actions', items: (r) => [{ heading: 'Actions' }, { label: 'Copy payment ID', onClick: () => navigator.clipboard?.writeText(r.id) }, { divider: true }, { label: 'View customer' }, { label: 'View payment details' }] },
]

export default function Example() {
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState({ key: null, dir: 'asc' })
  const [hidden, setHidden] = useState([])
  const [picked, setPicked] = useState([])
  const [page, setPage] = useState(1)

  const rows = useMemo(() => {
    const found = PAYMENTS.filter((p) => p.email.includes(query.trim().toLowerCase()))
    if (!sort.key) return found
    const sign = sort.dir === 'asc' ? 1 : -1
    return [...found].sort((a, b) => (typeof a[sort.key] === 'number' ? a[sort.key] - b[sort.key] : a[sort.key].localeCompare(b[sort.key])) * sign)
  }, [query, sort])
  const pages = Math.max(1, Math.ceil(rows.length / PER_PAGE))
  const at = Math.min(page, pages)
  const shown = rows.slice((at - 1) * PER_PAGE, at * PER_PAGE)

  const onSort = (key) => setSort((s) => (s.key !== key ? { key, dir: 'asc' } : s.dir === 'asc' ? { key, dir: 'desc' } : { key: null, dir: 'asc' }))

  return (
    <Table size="md" width="column" caption="Payments" columns={COLUMNS} rows={shown} empty="No payments."
      sort={sort.key} dir={sort.dir} onSort={onSort} hidden={hidden} selection={picked} onSelection={setPicked}
      toolbar={<>
        <Input size="md" variant="outline" placeholder="Filter by email" value={query} onChange={(e) => { setQuery(e.target.value); setPage(1) }} className="max-w-60" />
        <Menu closeOnSelect={false} placement="bottom-end" align="end" aria-label="Columns"
          items={HIDEABLE.map((c) => ({ label: c.label, checked: !hidden.includes(c.key), onClick: () => setHidden((h) => (h.includes(c.key) ? h.filter((x) => x !== c.key) : [...h, c.key])) }))}
          trigger={({ open, props }) => <MenuTrigger size="md" chevron open={open} {...props}>Columns</MenuTrigger>} />
      </>}
      foot={<>
        <p className="kol-ui-body text-meta">{picked.length} of {rows.length} rows picked.</p>
        <Pagination size="sm" numbers={false} page={at} count={pages} onChange={setPage} />
      </>} />
  )
}
