import { useState } from 'react'
import { MediaViewer, SectionText, KIND_LABEL, Table } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import IndexCard from './IndexCard.jsx'

/* taxonomy-ok: organism — a folder's index page: its header, the contents (cards or a table) and the Quick Look over its files */

const fileLabel = (r) => KIND_LABEL[r.kind] ?? (r.ext ? r.ext.toUpperCase() : 'File')

const COLUMNS = [{ accessor: 'no', header: 'No.' }, { accessor: 'part', header: 'Part' }, { accessor: 'date', header: 'Date' }, { accessor: 'meta', header: 'Covers' }]

export default function DocumentIndex({ rows, title, lede, onNavigate, variant = 'cards', columns, accent = 'var(--kol-accent-primary)' }) {
  const files = rows.filter((r) => r.file)
  const [open, setOpen] = useState(null)
  const index = rows.map((r) => (r.file
    ? { ...r, href: r.file, meta: r.meta ?? fileLabel(r), onClick: (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; e.preventDefault(); setOpen(files.indexOf(r)) } }
    : r))
  return (
    <div className="kol-page flex flex-col gap-6">
      {title && <SectionText level="document" headline={title} body={lede} />}
      {variant === 'table'
        ? <ContentsTable index={index} onNavigate={onNavigate} columns={columns} accent={accent} caption={title ?? 'Contents'} />
        : <Contents index={index} onNavigate={onNavigate} />}
      <MediaViewer
        variant="window"
        files={files.map((f) => ({ key: f.file.split('?')[0], name: f.title, url: f.file, type: f.kind === 'image' ? 'image/' : undefined }))}
        index={open}
        onIndex={setOpen}
        onClose={() => setOpen(null)}
        meta={(x) => fileLabel(files.find((f) => f.file === x.url))}
      />
    </div>
  )
}

function scrollToAnchor(e) {
  e.preventDefault()
  const id = e.currentTarget.getAttribute('href')?.slice(1)
  if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const routed = (onNavigate, to) => (e) => { if (!onNavigate || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; e.preventDefault(); onNavigate(to) }

export function Contents({ index, onNavigate }) {
  if (!index.length) return null
  const parts = [...new Set(index.map((s) => s.part ?? ''))]
  const row = (s) => (
    <li key={s.to ?? s.id}>
      <IndexCard href={s.href ?? s.to ?? `#${s.id}`} onClick={s.onClick ?? (s.to ? routed(onNavigate, s.to) : scrollToAnchor)} label={s.label} title={s.title ?? s.nav} meta={s.meta} />
    </li>
  )
  return (
    <div className="mt-12 flex flex-col gap-10 max-w-panel">
      {parts.map((p) => (
        <div key={p || 'all'} className="flex flex-col gap-4">
          {p && <h3 className="kol-prose-label m-0">{p}</h3>}
          <ul className="m-0 grid list-none grid-cols-1 gap-2 p-0 md:grid-cols-2">{index.filter((s) => (s.part ?? '') === p).map(row)}</ul>
        </div>
      ))}
    </div>
  )
}

function ContentsTable({ index, onNavigate, columns, accent, caption }) {
  const head = 'kol-table-cell-title uppercase bg-[var(--kol-fg-04)] first:ps-4 last:pe-4 first:rounded-tl-[4px] last:rounded-tr-[4px]'
  const body = 'kol-table-cell-text whitespace-normal first:ps-4 last:pe-4 [&_a]:text-[var(--kol-surface-on-primary)] [&_a]:no-underline [&_a]:decoration-[var(--kol-document-accent)] [&_a]:decoration-[1.5px] [&_a]:underline-offset-4 [&_a:hover]:underline'
  const extra = columns ?? COLUMNS.filter((c) => index.some((r) => r[c.accessor] != null && r[c.accessor] !== ''))
  const link = (r) => {
    const to = r.href ?? r.to ?? `#${r.id}`
    return <a href={to} onClick={r.onClick ?? (r.to ? routed(onNavigate, r.to) : scrollToAnchor)}>{r.title ?? r.nav}</a>
  }
  const cols = [
    ...extra.filter((c) => c.accessor === 'no'),
    { accessor: 'title', header: 'Title', render: (r) => <span className="inline-flex items-center gap-2">{r.icon && <IconLoader name={r.icon} size={16} className="text-oq-48" />}{link(r)}</span> },
    ...extra.filter((c) => c.accessor !== 'no'),
  ].map((c) => ({ ...c, headerClassName: head, className: body }))
  return (
    <div className="mt-8" style={{ '--kol-document-accent': accent }}>
      <Table variant="simple" width="column" caption={caption} columns={cols} rows={index.map((r) => ({ ...r, id: r.id ?? r.to ?? r.file }))} />
    </div>
  )
}
