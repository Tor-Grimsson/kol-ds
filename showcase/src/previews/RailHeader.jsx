import { Button, RailHeader } from '@kolkrabbi/kol-component'

export const stage = 'hug'

export const variants = ['default', 'docked']

export default function RailHeaderPreview({ variant = 'default' }) {
  if (variant === 'docked') return (
    <div className="flex w-60 flex-col">
      <RailHeader docked title="Flow" subtitle="obstacles" actions={<Button iconOnly="x" aria-label="Close" />} />
    </div>
  )
  return (
    <div className="dark flex w-[264px] flex-col gap-4 rounded-[var(--kol-app-menu-r)] bg-surface-secondary p-4">
      <RailHeader title="Inspector" />
    </div>
  )
}

export function examples({ variant = 'default' }) {
  if (variant !== 'docked') return null
  return (
    <div className="flex w-60 flex-col">
      <RailHeader docked size="sm" title="Untitled" actions={<Button iconOnly="panel-left" aria-label="Collapse" />} />
    </div>
  )
}
