import { Toggle } from '@kolkrabbi/kol-component'

export const title = 'Disabled'

export default function Example() {
  return (
    <div className="flex gap-2">
      <Toggle size="md" variant="primary" disabled>Off</Toggle>
      <Toggle size="md" variant="primary" disabled pressed>On</Toggle>
    </div>
  )
}
