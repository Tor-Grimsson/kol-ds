import { CursorProvider, CursorOverlay, useCursor } from '@kolkrabbi/kol-framework'

export const stage = 'full'
export const frame = 360

function Target() {
  const { setVisible } = useCursor()
  return (
    <div onMouseEnter={() => setVisible(true)} onMouseLeave={() => setVisible(false)} className="m-12 h-48 border border-fg-12 flex items-center justify-center kol-mono-12 text-meta">
      Move over this box
    </div>
  )
}

export default function CursorOverlayPreview() {
  return <CursorProvider><Target /><CursorOverlay /></CursorProvider>
}
