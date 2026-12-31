import { ConstructionFrameLine } from '@kolkrabbi/kol-component'

export const title = 'A line with its name'
export const text = '`label` writes the name at the line\'s end, over it. `anchor="start"` writes it past the end, level with the line.'

export default function Example() {
  return (
    <svg viewBox="0 0 448 120" className="w-full max-w-md" role="img" aria-label="A named guide and a named frame line">
      <ConstructionFrameLine guide label="x-height" x1={20} y1={40} x2={428} y2={40} />
      <ConstructionFrameLine label="Baseline" anchor="start" x1={20} y1={90} x2={340} y2={90} />
    </svg>
  )
}
