import { useRef, useState } from 'react'
import { Switch, CanvasGuides, CanvasRuler } from '@kolkrabbi/kol-component'

export const title = 'Locked'
export const text = 'Turn `interactive` off and the lines only show.'
export const height = 480

export default function CanvasGuidesLocked() {
  const box = useRef(null)
  const [guides, setGuides] = useState({ h: [270], v: [180, 900] })
  const [locked, setLocked] = useState(true)
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div ref={box} className="relative overflow-hidden rounded-(--kol-radius-8) bg-ui-field p-[18px]">
        <CanvasRuler containerRef={box} disabled={locked} />
        <CanvasGuides containerRef={box} guides={guides} setGuides={setGuides} interactive={!locked} />
        <div data-canvas-frame className="m-6 aspect-video bg-ui-field-strong" />
      </div>
      <Switch label="Lock guides" checked={locked} onChange={setLocked} />
    </div>
  )
}
