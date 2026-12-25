import NavRow from '../molecules/NavRow.jsx'
import { PopoverPanel } from '../utilities/Popover.jsx'

/**
 * WindowHistory — The editor's History window. the editor's History window (from kol-fxr's `shell/windows/WindowHistory.jsx`, plan-2026-12-08-ds-owns-the-ui
 * 3.2): the undo stack as rows, oldest at the top, the current state lit, undone steps dimmed below it; a press goes to
 * that row. "No history yet." while there is only the open state.
 *
 *   rows      the states' labels, oldest first (the host writes them: "Open", "Add Rect", "Move Text")
 *   current   the index of the current state
 *   onGoTo(i) step back or forward to row i (the host's undo and redo)
 */
export default function WindowHistory({ rows = [], current = 0, onGoTo, onClose }) {
  return (
    <PopoverPanel variant="window" title="History" name="history" onClose={onClose}>
      {rows.length <= 1 ? (
        <p className="kol-ui-help text-oq-64">No history yet.</p>
      ) : (
        <div className="-mx-2 flex max-h-96 flex-col overflow-y-auto" data-history>
          {rows.map((label, i) => (
            <span key={i} className={i > current ? 'opacity-60' : ''}>
              <NavRow size="xs" label={label} selected={i === current} onClick={() => onGoTo?.(i)} data-history-row={i} />
            </span>
          ))}
        </div>
      )}
    </PopoverPanel>
  )
}
