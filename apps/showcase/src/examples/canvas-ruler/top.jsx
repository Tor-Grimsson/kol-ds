import { useRef } from 'react'
import { CanvasRuler } from '@kolkrabbi/kol-component'

export const title = 'Top only'
export const text = 'A page of text needs the top ruler alone. Set `axes="h"`.'
export const height = 480

export default function CanvasRulerTop() {
  const box = useRef(null)
  return (
    <div ref={box} className="relative w-full max-w-md overflow-hidden rounded-(--kol-radius-8) bg-ui-field pt-[18px]">
      <CanvasRuler containerRef={box} axes="h" virtualWidth={210} />
      <div data-canvas-frame className="mx-auto my-6 aspect-[210/297] w-1/2 bg-ui-field-strong" />
    </div>
  )
}
