import { useMemo, useState } from 'react'
import { Button, Checkbox, Input, Menu, MenuTrigger, Table } from '@kolkrabbi/kol-component'

export const title = 'Data table'
export const text = 'Table with a filter, a Columns menu, rows you pick, a menu on each row, a sort and pages. You hold the rows and pass them in.'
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

export default function TableDataTable() {
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState({ key: null, dir: 'asc' })
  const [hidden, setHidden] = useState([])
  const [picked, setPicked] = useState([])
  const [page, setPage] = useState(0)

  const rows = useMemo(() => {
    const found = PAYMENTS.filter((p) => p.email.includes(query.trim().toLowerCase()))
    if (!sort.key) return found
    const sign = sort.dir === 'asc' ? 1 : -1
    return [...found].sort((a, b) => (typeof a[sort.key] === 'number' ? a[sort.key] - b[sort.key] : a[sort.key].localeCompare(b[sort.key])) * sign)
  }, [query, sort])
  const pages = Math.max(1, Math.ceil(rows.length / PER_PAGE))
  const at = Math.min(page, pages - 1)
  const shown = rows.slice(at * PER_PAGE, at * PER_PAGE + PER_PAGE)
  const allOn = shown.length > 0 && shown.every((r) => picked.includes(r.id))

  const onSort = (key) => setSort((s) => (s.key !== key ? { key, dir: 'asc' } : s.dir === 'asc' ? { key, dir: 'desc' } : { key: null, dir: 'asc' }))
  const pick = (id, on) => setPicked((list) => (on ? [...list, id] : list.filter((x) => x !== id)))
  const pickPage = (on) => setPicked((list) => (on ? [...new Set([...list, ...shown.map((r) => r.id)])] : list.filter((x) => !shown.some((r) => r.id === x))))

  const columns = [
    { header: <Checkbox aria-label="Pick every row on this page" checked={allOn} onChange={pickPage} />, accessor: 'pick', style: { width: 48 }, render: (r) => <Checkbox aria-label={`Pick ${r.email}`} checked={picked.includes(r.id)} onChange={(on) => pick(r.id, on)} /> },
    { header: 'Status', accessor: 'status' },
    { header: 'Email', accessor: 'email', sortable: true },
    { header: 'Amount', accessor: 'amount', sortable: true, style: { textAlign: 'right' }, render: (r) => `${r.amount.toFixed(2)} kr` },
    {
      header: <span className="sr-only">Actions</span>, accessor: 'actions', style: { width: 48 },
      render: (r) => (
        <Menu placement="bottom-end" align="end" aria-label={`Actions for ${r.email}`}
          items={[{ heading: 'Actions' }, { label: 'Copy payment ID', onClick: () => navigator.clipboard?.writeText(r.id) }, { divider: true }, { label: 'View customer' }, { label: 'View payment details' }]}
          trigger={({ open, props }) => <MenuTrigger iconOnly="more-horizontal" size="xs" aria-label="Open menu" open={open} {...props} />} />
      ),
    },
  ].filter((c) => !hidden.includes(c.accessor)).map((c) => ({ ...c, style: { verticalAlign: 'middle', ...c.style } }))

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex items-center justify-between gap-4">
        <Input size="md" variant="outline" placeholder="Filter by email" value={query} onChange={(e) => { setQuery(e.target.value); setPage(0) }} className="max-w-60" />
        <Menu closeOnSelect={false} placement="bottom-end" align="end" aria-label="Columns"
          items={HIDEABLE.map((c) => ({ label: c.label, checked: !hidden.includes(c.key), onClick: () => setHidden((h) => (h.includes(c.key) ? h.filter((x) => x !== c.key) : [...h, c.key])) }))}
          trigger={({ open, props }) => <MenuTrigger size="md" chevron open={open} {...props}>Columns</MenuTrigger>} />
      </div>
      <Table variant="simple" size="md" width="column" className="w-full" caption="Payments" columns={columns} rows={shown} sort={sort.key} dir={sort.dir} onSort={onSort} />
      <div className="flex items-center justify-between gap-4">
        <p className="kol-ui-body text-meta">{picked.length} of {rows.length} rows picked.</p>
        <div className="flex gap-2">
          <Button size="md" variant="outline" disabled={at === 0} onClick={() => setPage(at - 1)}>Previous</Button>
          <Button size="md" variant="outline" disabled={at >= pages - 1} onClick={() => setPage(at + 1)}>Next</Button>
        </div>
      </div>
    </div>
  )
}
