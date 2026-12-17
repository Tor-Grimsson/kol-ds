import { useRef } from 'react'
import { CanvasRuler } from '@kolkrabbi/kol-component'

export const title = 'Plain'
export const text = 'Numbers alone, without ticks, for a quieter frame.'
export const height = 384

export default function CanvasRulerPlain() {
  const box = useRef(null)
  return (
    <div ref={box} className="relative w-full max-w-md overflow-hidden rounded-(--kol-radius-8) bg-ui-field p-[18px]">
      <CanvasRuler containerRef={box} variant="plain" />
      <div data-canvas-frame className="m-6 aspect-video bg-ui-field-strong" />
    </div>
  )
}
