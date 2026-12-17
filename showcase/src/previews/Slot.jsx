import { Slot, Button, Breadcrumb } from '@kolkrabbi/kol-component'

export const stage = 'hug'

export const variants = ['bar', 'text']

export default function SlotPreview({ variant = 'bar' }) {
  if (variant === 'text') {
    return <Slot as="span" name="count" className="kol-mono-12 text-fg-48">2 folders, 1 file, 9.3 MB</Slot>
  }
  return (
    <div className="w-[560px] rounded-[var(--kol-radius-8)] border border-fg-08">
      <Slot name="crumbs" bar className="border-b border-fg-08">
        <Breadcrumb items={[{ label: 'Media' }, { label: 'video' }, { label: 'optic-reaction.mp4' }]} />
      </Slot>
    </div>
  )
}

export function examples({ variant = 'bar' }) {
  if (variant === 'text') return null
  return (
    <div className="w-[560px] rounded-[var(--kol-radius-8)] border border-fg-08">
      <Slot name="foot" bar className="justify-end">
        <Slot as="span" name="count" className="kol-mono-12 text-fg-48 mr-auto">2 folders, 1 file, 9.3 MB</Slot>
        <Button variant="ghost">Cancel</Button>
        <Button variant="accent">Use</Button>
      </Slot>
    </div>
  )
}
