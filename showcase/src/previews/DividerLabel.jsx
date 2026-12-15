import { DividerLabel } from '@kolkrabbi/kol-component'

export const stage = 'sm'

export default function DividerLabelPreview() {
  return (
    <div className="flex w-52 flex-col gap-3">
      <DividerLabel>Shader effects</DividerLabel>
    </div>
  )
}

export function examples() {
  return (
    <div className="flex w-52 flex-col gap-3">
      <DividerLabel>Vector effects</DividerLabel>
    </div>
  )
}
