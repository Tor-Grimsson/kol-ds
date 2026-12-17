import { Toggle } from '@kolkrabbi/kol-component'

export const title = 'Disabled'

export default function ToggleDisabled() {
  return (
    <div className="flex gap-2">
      <Toggle size="md" filled disabled>Off</Toggle>
      <Toggle size="md" filled disabled pressed>On</Toggle>
    </div>
  )
}
