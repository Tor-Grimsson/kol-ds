import { Checkbox } from '@kolkrabbi/kol-component'

export const title = 'Disabled'

export default function CheckboxDisabled() {
  return (
    <div className="flex flex-col gap-3">
      <Checkbox disabled label="Sync to the cloud" />
      <Checkbox disabled checked label="Save on this computer" />
    </div>
  )
}
