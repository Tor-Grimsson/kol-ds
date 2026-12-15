import { ModalDialog } from '../molecules/Modal.jsx'

export default function WindowBaking({ done = 0, total = 1 }) {
  return (
    <ModalDialog open title="Baking loop…" actions={<span className="kol-ui-meta pr-2 text-oq-64" data-bake-count>{done} / {total}</span>}>
      <div className="px-4 pb-4" data-window="baking">
        <div className="h-1.5 overflow-hidden rounded-[var(--kol-radius-4)] bg-ui-field">
          <div className="h-full bg-accent-primary transition-[width] duration-75 ease-linear" style={{ width: `${Math.round((done / Math.max(1, total)) * 100)}%` }} />
        </div>
      </div>
    </ModalDialog>
  )
}
