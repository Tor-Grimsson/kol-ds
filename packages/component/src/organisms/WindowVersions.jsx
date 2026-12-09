import Button from '../atoms/Button.jsx'
import { ModalDialog } from '../molecules/Modal.jsx'

/* taxonomy-ok: organism — composes ModalDialog and Button rows */
/**
 * WindowVersions — a file's Version history window, from kol-fxr's `editor/files/Autosave.jsx` (kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 3.16): the kept versions newest first, each its picture, name and age with Restore;
 * a line while the file was never saved, another while it has no versions yet; Close. The versions are the host's
 * (kol-fxr keeps them, one every few minutes, and puts a restored one back on its canvas, rack or page).
 *
 * @param {boolean}  saved  the file has been saved (unsaved, the window says so and lists nothing)
 * @param {Object[]} rows  [{ key, thumb (an image URL, or none), name, when (its age as words) }]; null while loading
 * @param {Function} onRestore  (key); the window closes after
 * @param {Function} onClose
 */
export default function WindowVersions({ saved, rows, onRestore, onClose }) {
  const restore = (key) => { onRestore?.(key); onClose?.() }
  return (
    <ModalDialog variant="kolbox" open movable="versions" onClose={onClose} title="Version history"
      footer={<><span className="flex-1" /><Button variant="kolbox" onClick={onClose}>Close</Button></>}>
      <div className="flex max-h-[420px] flex-col gap-1 overflow-y-auto px-4 pb-4" data-window="versions">
        {!saved && <p className="text-[11px] leading-[15px] text-oq-64">Save the file first; its versions are kept from then on.</p>}
        {saved && rows && rows.length === 0 && <p className="text-[11px] leading-[15px] text-oq-64">No earlier versions yet. One is kept every few minutes while you edit.</p>}
        {saved && rows?.map((v) => (
          <div key={v.key} className="flex items-center gap-3 py-1" data-version={v.key}>
            {v.thumb ? <img src={v.thumb} alt="" className="size-10 shrink-0 rounded-[var(--kol-radius-4)] object-cover" /> : <span className="size-10 shrink-0" />}
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="text-[length:var(--kol-kolbox-text)] leading-[var(--kol-kolbox-text-lh)] tracking-[var(--kol-kolbox-text-ls)] font-[var(--kol-kolbox-label-weight,500)] text-surface-on-primary truncate">{v.name || 'Untitled'}</span>
              <span className="text-[11px] leading-[15px] text-oq-64">{v.when}</span>
            </span>
            <Button variant="kolbox" onClick={() => restore(v.key)}>Restore</Button>
          </div>
        ))}
      </div>
    </ModalDialog>
  )
}
