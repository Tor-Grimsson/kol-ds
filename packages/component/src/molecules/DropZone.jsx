import { useState } from 'react'

const hasFiles = (e) => e.dataTransfer.types.includes('Files')

/**
 * DropZone: A place to drop files on. While files are held over it, a frame and one line say what a drop does.
 *
 * It wraps what is already there: a grid, a canvas, a window's body. Only files count: a row or a layer dragged inside the
 * app shows nothing and passes through. A drop has no keyboard form, so keep a button beside it that opens the file picker.
 *
 * @param {string}    [label]      the line that says what a drop does
 * @param {Function}  [onDrop]     `(dataTransfer, event) => void`, for a drop of files; read a dropped folder from `dataTransfer.items` before you return, and where it landed from the event. Unset, nothing is taken
 * @param {string}    [className]  its place and size
 * @param {ReactNode} [children]   what it lies over
 */
export default function DropZone({ label, onDrop, className = '', children }) {
  const [over, setOver] = useState(false)
  const take = onDrop && {
    onDragOver: (e) => { if (hasFiles(e)) { e.preventDefault(); setOver(true) } },
    onDragLeave: (e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOver(false) },
    onDrop: (e) => { if (hasFiles(e)) { e.preventDefault(); setOver(false); onDrop(e.dataTransfer, e) } },
  }
  return (
    <div className={`relative ${className}`.trim()} {...take}>
      {children}
      {onDrop && over && (
        <div className="pointer-events-none absolute inset-4 z-10 flex items-center justify-center rounded-(--kol-radius-12) bg-(--kol-fg-08) shadow-[inset_0_0_0_1px_var(--kol-accent-primary)]" data-drop-over>
          <span className="kol-drop-zone-label rounded-(--kol-radius-12) bg-surface-secondary px-4 py-2 text-surface-on-primary shadow-(--kol-shadow-float)">{label}</span>
        </div>
      )}
    </div>
  )
}
