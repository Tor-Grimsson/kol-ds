import { FloatingEdges, FloatingGrip, useFloating } from '@kolkrabbi/kol-component'

export const title = 'Grip'
export const text = 'The three variants of FloatingGrip, on parts of your own.'

const Part = ({ variant, className }) => {
  const { box, onDrag, grip, edges } = useFloating({ x: 0, y: 0, scale: 1 }, { width: 120, inside: true, resize: 'both' })
  return (
    <div onPointerDown={onDrag} style={{ translate: `${box.x}px ${box.y}px`, width: box.width, height: box.height }}
      className={`absolute top-4 flex h-24 w-30 cursor-grab touch-none items-center justify-center rounded-(--kol-radius-4) bg-surface-primary select-none ${className}`}>
      {variant}
      <FloatingEdges {...edges} />
      <FloatingGrip {...grip} variant={variant} />
    </div>
  )
}

export default function Example() {
  return (
    <div className="relative h-56 w-full overflow-hidden rounded-(--kol-radius-8) bg-ui-field">
      <Part variant="boxed" className="left-4" />
      <Part variant="bare" className="left-40" />
      <Part variant="corner" className="left-76" />
    </div>
  )
}
