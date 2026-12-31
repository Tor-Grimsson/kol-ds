import { OverlayMark } from '@kolkrabbi/kol-component'

export const title = 'A name beside a handle'
export const text = '`OverlayMark` draws one handle inside an SVG, and `label` puts its name beside it.'

const HANDLES = [['Shoulder', 'round', 120, 60], ['Join', 'square', 60, 180], ['Weight', 'diamond', 250, 130]]

export default function Example() {
  return (
    <svg viewBox="0 0 360 220" className="w-full max-w-[360px]" role="img" aria-label="A curve with three named handles">
      <path d="M60 180C60 100 80 60 120 60S250 80 250 130V180" fill="none" stroke="var(--kol-accent-primary)" />
      {HANDLES.map(([label, shape, x, y]) => <OverlayMark key={label} shape={shape} x={x} y={y} label={label} />)}
    </svg>
  )
}
