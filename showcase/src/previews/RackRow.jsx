import { RackCase, RackRow } from '@kolkrabbi/kol-hardware'

export const stage = 'full'

export default function RackRowPreview() {
  return (
    <div className="overflow-x-auto">
      <RackCase hp={40}>
        <RackRow height="1u" />
      </RackCase>
    </div>
  )
}

export function examples() {
  return (
    <div className="overflow-x-auto">
      <RackCase hp={40}>
        <RackRow height="3u" />
      </RackCase>
    </div>
  )
}
