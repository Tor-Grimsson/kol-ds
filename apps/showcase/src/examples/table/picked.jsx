import { useState } from 'react'
import { Table } from '@kolkrabbi/kol-component'

export const title = 'A picked row'
export const text = 'With `selected` a row is lit and reads as picked. Here a press on a row picks it.'
export const height = 320

const ROWS = [
  { id: 'INV-001', status: 'Paid', method: 'Card' },
  { id: 'INV-002', status: 'Waiting', method: 'Bank' },
  { id: 'INV-003', status: 'Unpaid', method: 'Bank' },
  { id: 'INV-004', status: 'Paid', method: 'Card' },
]

const COLUMNS = [
  { header: 'Invoice', accessor: 'id' },
  { header: 'Status', accessor: 'status' },
  { header: 'Method', accessor: 'method' },
]

export default function Example() {
  const [picked, setPicked] = useState('INV-002')
  return <Table variant="simple" size="md" width="column" className="w-full" caption="Invoices" columns={COLUMNS} rows={ROWS} selected={(r) => r.id === picked} onOpen={(r) => setPicked(r.id)} />
}
