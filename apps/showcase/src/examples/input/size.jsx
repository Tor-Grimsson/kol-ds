import { Input } from '@kolkrabbi/kol-component'

export const title = 'Size'
export const text = 'The default is `xs`, for tools and rails. A form uses `md`.'

export default function InputSize() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <Input size="xs" placeholder="24" aria-label="Extra small" />
      <Input size="sm" placeholder="28" aria-label="Small" />
      <Input size="md" placeholder="32" aria-label="Medium" />
      <Input size="lg" placeholder="40" aria-label="Large" />
    </div>
  )
}
