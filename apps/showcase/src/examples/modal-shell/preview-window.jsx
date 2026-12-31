import { useRef, useState } from 'react'
import { Button, ModalDialog, Output } from '@kolkrabbi/kol-component'

export const title = 'A preview over a canvas'
export const text = 'No title: `leading` holds the button at the left, `actions` the ones before the close, `line` draws the line under them. `place` is where it opens, `data-theme="dark"` keeps it dark, and what is beside it still takes a press.'

function wave(ctx, seconds, w, h) {
  ctx.clearRect(0, 0, w, h)
  ctx.strokeStyle = getComputedStyle(ctx.canvas).color
  ctx.lineWidth = 3
  ctx.beginPath()
  for (let x = 0; x <= w; x += 2) ctx.lineTo(x, h / 2 + Math.sin(x / 40 + seconds * 3) * Math.min(1, seconds / 2) * h * 0.3)
  ctx.stroke()
}

export default function Example() {
  const canvas = useRef(null)
  const [place, setPlace] = useState(null)
  const [run, setRun] = useState(0)
  const open = () => { const r = canvas.current.getBoundingClientRect(); setPlace({ x: r.left + 16, y: r.top + 16 }) }
  return (
    <div ref={canvas} className="flex h-96 w-full items-end justify-end rounded-[var(--kol-radius-4)] bg-ui-field p-4">
      <Button size="md" variant="primary" onClick={open}>Preview</Button>
      <ModalDialog open={place !== null} onClose={() => setPlace(null)} blocking={false} movable="showcase-preview" place={place ?? undefined} width={320}
        aria-label="Preview" data-theme="dark" line
        leading={<Button iconOnly="rotate-left" aria-label="Restart" onClick={() => setRun(run + 1)} />}
        actions={<><Button iconOnly="settings-sliders-vertical" aria-label="Settings" onClick={() => {}} /><Button iconOnly="external-link" aria-label="Open in full" onClick={() => {}} /></>}>
        <Output key={run} draw={wave} width={640} height={512} aspect="5 / 4" ground="black" radius={0} />
      </ModalDialog>
    </div>
  )
}
