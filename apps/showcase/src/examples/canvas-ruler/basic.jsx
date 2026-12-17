import { useRef, useState } from 'react'
import { CanvasGuides, CanvasRuler } from '@kolkrabbi/kol-component'

export const height = 384

export default function CanvasRulerBasic() {
  const box = useRef(null)
  const [guides, setGuides] = useState({ h: [270], v: [540] })
  return (
    <div ref={box} className="relative w-full max-w-md overflow-hidden rounded-(--kol-radius-8) bg-ui-field p-[18px]">
      <CanvasRuler containerRef={box} />
      <CanvasGuides containerRef={box} guides={guides} setGuides={setGuides} interactive />
      <div data-canvas-frame className="relative m-6 aspect-video bg-fg-12">
        <div className="absolute top-1/4 left-1/3 size-1/3 rounded-full bg-accent-primary" />
      </div>
    </div>
  )
}
