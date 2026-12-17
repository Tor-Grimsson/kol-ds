import { DividerLabel } from '@kolkrabbi/kol-component'

export const title = 'DividerLabel'
export const text = 'Names the group under it.'

export default function DividerDividerLabel() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <DividerLabel>Effects</DividerLabel>
      <p className="kol-ui-body">Drop shadow</p>
      <p className="kol-ui-body">Blur</p>
    </div>
  )
}
