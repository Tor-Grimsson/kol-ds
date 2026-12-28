import { Button, ModalDialog, SpecList } from '@kolkrabbi/kol-component'

/**
 * DatabasePeek: One row, its columns under each other.
 *
 * @param {object}    [row]      `{ raw, cells }` of a grid; none keeps the window shut
 * @param {Array}     columns    the grid's columns
 * @param {string}    title      the window's heading
 * @param {Function}  onClose    closes it
 * @param {Array}     [actions]  `[{ label, icon, run }]`, the host's buttons for the row
 * @param {ReactNode} [children] the host's own picture of the row, over the list
 */
export function DatabasePeek({ row, columns, title, onClose, actions = [], children }) {
  return (
    <ModalDialog open={!!row} onClose={onClose} title={title} width="560px"
      footer={actions.length > 0 && actions.map((a) => <Button key={a.label} size="md" variant="primary" iconLeft={a.icon} onClick={() => { onClose(); a.run() }}>{a.label}</Button>)}>
      {row && (
        <div className="kol-database flex flex-col gap-4 p-4" data-database-peek>
          {children}
          <SpecList items={row.cells.map((c, i) => ({
            label: columns[i].name,
            value: c.href ? <a href={c.href} target="_blank" rel="noreferrer noopener" className="break-all underline underline-offset-2">{c.text}</a> : <span className="break-words">{c.text}</span>,
          }))} />
        </div>
      )}
    </ModalDialog>
  )
}
