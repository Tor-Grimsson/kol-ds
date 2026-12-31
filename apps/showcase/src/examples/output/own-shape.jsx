import { useEffect, useRef } from 'react'
import { Output } from '@kolkrabbi/kol-component'

export const title = 'Its own shape'
export const text = '`aspect="auto"` follows the canvas: set its `style.aspectRatio` and the box takes it.'

export default function Example() {
  const source = useRef(null)
  const frame = useRef(null)
  useEffect(() => {
    const from = source.current, to = frame.current
    const ctx = from.getContext('2d')
    ctx.fillStyle = getComputedStyle(from).color
    ctx.arc(160, 90, 48, 0, Math.PI * 2)
    ctx.fill()
    to.width = from.width
    to.height = from.height
    to.style.aspectRatio = `${from.width} / ${from.height}`
    to.getContext('2d').drawImage(from, 0, 0)
  }, [])
  return (
    <div className="relative h-56 w-full overflow-hidden rounded-(--kol-radius-8) bg-ui-field">
      <div className="h-full overflow-y-auto p-4">
        <div className="h-96" />
        <canvas ref={source} width={320} height={180} className="block rounded-(--kol-radius-4) bg-black text-accent-primary" />
      </div>
      <Output floating label="Go to Output" canvasRef={frame} onClick={() => source.current.scrollIntoView({ block: 'center', behavior: 'smooth' })} aspect="auto" ground="black" />
    </div>
  )
}
