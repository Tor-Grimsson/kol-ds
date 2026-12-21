import { Switch } from '@kolkrabbi/kol-component'

export const title = 'Disabled'

export default function Example() {
  return (
    <div className="flex flex-col gap-3">
      <Switch disabled label="Share with the team" />
      <Switch disabled checked label="Keep a backup" />
    </div>
  )
}
