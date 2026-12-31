import { Output } from '@kolkrabbi/kol-component'

export const title = 'Screen'
export const text = '`draw` gets a canvas every frame. Hand a `canvasRef` instead to draw it yourself.'

function scope(ctx, seconds, w, h) {
  ctx.clearRect(0, 0, w, h)
  ctx.strokeStyle = '#f2c14e'
  ctx.lineWidth = 2
  ctx.beginPath()
  for (let x = 0; x <= w; x += 2) ctx.lineTo(x, h / 2 + Math.sin(x / 24 + seconds * 3) * Math.sin(x / 90) * h * 0.35)
  ctx.stroke()
}

export default function Example() {
  return <Output className="w-80" draw={scope} width={640} height={256} aspect="5 / 2" ground="black" line radius={2} />
}
