import { ColorField } from '@kolkrabbi/kol-component'

export const stage = 'md'

export default function ColorFieldPreview() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <ColorField label="Background" value="#0b0b0b" onClick={() => {}} />
    </div>
  )
}

export function examples() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <ColorField label="Accent" value="#3740d3" />
    </div>
  )
}
