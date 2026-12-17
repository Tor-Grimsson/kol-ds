import { Input } from '@kolkrabbi/kol-component'

export const title = 'Text'
export const text = 'A letter at the start with `prefix`, a word at the end with `suffix`. Longer text at the start goes in `slotLeft`.'

export default function InputText() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <Input size="md" prefix="#" placeholder="FF5A1F" aria-label="Colour" />
      <Input size="md" prefix="$" suffix="USD" placeholder="0.00" aria-label="Price" />
      <Input size="md" slotLeft={<span className="text-meta">https://</span>} suffix=".com" placeholder="studio" aria-label="Address" />
    </div>
  )
}
