import { Table } from '@kolkrabbi/kol-component'

export const title = "A caption"
export const text = "`captionSide='bottom'` shows the caption under the table. Left out, the caption is for screen readers only."
export const height = 360

const ROWS = [
  { id: 'INV-001', status: 'Paid', method: 'Card', amount: 250 },
  { id: 'INV-002', status: 'Waiting', method: 'Bank', amount: 150 },
  { id: 'INV-003', status: 'Unpaid', method: 'Bank', amount: 350 },
  { id: 'INV-004', status: 'Paid', method: 'Card', amount: 450 },
]

const kr = (n) => `${n.toFixed(2)} kr`

const COLUMNS = [
  { header: 'Invoice', accessor: 'id' },
  { header: 'Status', accessor: 'status' },
  { header: 'Method', accessor: 'method' },
  { header: 'Amount', accessor: 'amount', render: (r) => kr(r.amount) },
]

export default function Example() {
  return <Table variant="simple" size="md" width="column" className="w-full" caption="Recent invoices" columns={COLUMNS} rows={ROWS} captionSide="bottom" />
}
