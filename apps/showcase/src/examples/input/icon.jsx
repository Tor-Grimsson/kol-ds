import { IconLoader } from '@kolkrabbi/kol-icons'
import { Input } from '@kolkrabbi/kol-component'

export const title = 'Icon'
export const text = '`iconLeft` puts one of your icons at the start. Put your own at the end with `slotRight`.'

export default function InputIcon() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <Input size="md" iconLeft="email" placeholder="Email" aria-label="Email" />
      <Input size="md" iconLeft="credit-card" placeholder="Card number" aria-label="Card number" slotRight={<IconLoader name="check" size={16} />} />
      <Input size="md" iconLeft="globe" placeholder="Website" aria-label="Website" slotRight={<IconLoader name="info" size={16} className="text-oq-48" />} />
    </div>
  )
}
