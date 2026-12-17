import { Divider } from '@kolkrabbi/kol-component'

export const title = 'Opacity'
export const text = 'Raise `opacity` for a stronger line.'

export default function DividerOpacity() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-6">
      <Divider opacity="08" />
      <Divider opacity="24" />
      <Divider opacity="48" />
    </div>
  )
}
