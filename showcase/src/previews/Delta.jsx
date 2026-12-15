import { Delta } from '@kolkrabbi/kol-component'

export const stage = 'hug'

export default function DeltaPreview() {
  return <Delta value="19.8%" from="10,740" />
}

export function examples() {
  return (
    <div className="flex flex-col gap-3">
      <Delta value="4.2%" direction="down" from="2,118" />
      <Delta value="0" direction="flat" from="312" fromLabel="was" />
    </div>
  )
}
