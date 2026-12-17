import { Table } from '@kolkrabbi/kol-component'

export const height = 480

const ROWS = [
  { id: 'INV-001', status: 'Paid', method: 'Card', amount: 250 },
  { id: 'INV-002', status: 'Waiting', method: 'Bank', amount: 150 },
  { id: 'INV-003', status: 'Unpaid', method: 'Bank', amount: 350 },
  { id: 'INV-004', status: 'Paid', method: 'Card', amount: 450 },
  { id: 'INV-005', status: 'Paid', method: 'Invoice', amount: 550 },
]

const kr = (n) => `${n.toFixed(2)} kr`

const COLUMNS = [
  { header: 'Invoice', accessor: 'id' },
  { header: 'Status', accessor: 'status' },
  { header: 'Method', accessor: 'method' },
  { header: 'Amount', accessor: 'amount', style: { textAlign: 'right' }, render: (r) => kr(r.amount) },
]

export default function TableBasic() {
  return (
    <div className="flex w-full flex-col gap-4">
      <Table variant="simple" size="md" width="column" className="w-full" caption="Recent invoices" columns={COLUMNS} rows={ROWS}
        footer={{ id: 'Total', amount: kr(ROWS.reduce((sum, r) => sum + r.amount, 0)) }} />
      <p aria-hidden="true" className="kol-ui-body text-center text-meta">Recent invoices</p>
    </div>
  )
}
