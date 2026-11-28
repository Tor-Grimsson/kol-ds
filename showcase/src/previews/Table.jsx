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

export const variants = ['default', 'simple', 'kolbox', 'folio']

export default function TablePreview({ variant = 'default' }) {
  /* folio (Folio batch E): Folio's table of books, each cell drawn by its column */
  if (variant === 'folio') return <div data-folio-theme="light" className="w-full bg-[var(--kol-folio-paper)] p-6 leading-[1.21] text-[var(--kol-folio-ink)] [font-family:var(--kol-font-family-float)]"><Table variant="folio" rows={[{ id: 'a', title: 'The Waves', call: '5 WAL 2026-08-01' }, { id: 'b', title: 'Walden', call: '6 PRS 1863-11-19' }]} rowHref={() => '#'} columns={[{ header: 'Title', render: (r) => <p className="kol-folio-row min-w-0 flex-1 truncate">{r.title}</p> }, { header: 'Call number', width: 195, render: (r) => <p className="kol-folio-meta w-[195px] shrink-0 truncate">{r.call}</p> }]} /></div>
  /* kolbox (plan-2026-11-18-kolbox-system W31.2 batch 5) */
  if (variant === 'kolbox') return <div className="flex h-[240px] w-full flex-col"><Table variant="kolbox" sort="modified" rows={[{ id: 'a', name: 'Composition 01', modified: Date.now() - 36e5, created: Date.now() - 864e5 }, { id: 'b', name: 'Poster', modified: Date.now() - 2 * 864e5, created: Date.now() - 9 * 864e5 }]} onOpen={() => {}} /></div>
  return <Table caption="Color tokens" columns={columns} rows={rows} variant={variant} />
}
