import { useState } from 'react'
import { Table } from '@kolkrabbi/kol-component'

export const stage = 'full'

const columns = [
  { accessor: 'token', header: 'Token' },
  { accessor: 'value', header: 'Value' },
  {
    accessor: 'swatch',
    header: 'Sample',
    render: (row) => (
      <span
        className="inline-block h-4 w-4 rounded-sm align-middle"
        style={{ background: row.value, outline: '1px solid var(--kol-fg-16)' }}
      />
    ),
  },
]

const rows = [
  { id: 1, token: 'fg-96', value: '#F5F5F5' },
  { id: 2, token: 'fg-48', value: '#7A7A7A' },
  { id: 3, token: 'accent', value: '#AD5038' },
]

export const variants = ['default', 'simple', 'list', 'catalog']

export default function TablePreview({ variant = 'default' }) {
  if (variant === 'list') return <div className="flex h-[240px] w-full flex-col"><Table variant="list" rows={rows} columns={[{ header: 'Token', render: (r) => <span className="truncate">{r.token}</span> }, { header: 'Value', width: 160, render: (r) => <span className="truncate">{r.value}</span> }]} onOpen={() => {}} /></div>
  if (variant === 'catalog') return <div className="w-full"><Table variant="catalog" rows={rows} rowHref={() => '#'} columns={[{ header: 'Token', render: (r) => <p className="min-w-0 flex-1 truncate">{r.token}</p> }, { header: 'Value', width: 160, render: (r) => <p className="w-[160px] shrink-0">{r.value}</p> }]} /></div>
  return <Table caption="Color tokens" columns={columns} rows={rows} variant={variant} />
}

export function examples({ variant = 'default' }) {
  const [opened, setOpened] = useState(null)
  if (variant !== 'default' && variant !== 'simple') return null
  return (
    <div className="flex w-full flex-col gap-2">
      <Table caption="Color tokens, click a row" columns={columns} rows={rows} variant={variant} onOpen={(row) => setOpened(row.token)} />
      <span className="kol-mono-12 text-meta">{opened ? `Opened ${opened}` : 'Click a row'}</span>
    </div>
  )
}
