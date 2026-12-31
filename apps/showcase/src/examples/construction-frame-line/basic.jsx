import { ConstructionFrameLine } from '@kolkrabbi/kol-component'

export default function Example() {
  return (
    <svg viewBox="0 0 240 120" className="w-full max-w-md" role="img" aria-label="Two frame lines and a guide">
      <ConstructionFrameLine x1={20} y1={100} x2={220} y2={100} />
      <ConstructionFrameLine x1={20} y1={100} x2={20} y2={20} />
      <ConstructionFrameLine guide x1={20} y1={40} x2={220} y2={40} />
    </svg>
  )
}
