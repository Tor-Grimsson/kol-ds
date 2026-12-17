import { Input } from '@kolkrabbi/kol-component'

export const title = 'Disabled'

export default function InputDisabled() {
  return (
    <div className="w-full max-w-xs">
      <Input disabled size="md" placeholder="Name" aria-label="Name" />
    </div>
  )
}
