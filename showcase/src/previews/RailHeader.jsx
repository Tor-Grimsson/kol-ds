import { Button, RailHeader } from '@kolkrabbi/kol-component'

export const stage = 'hug'

/* RailHeader — the default (the rail kit's title line) */
export const variants = ['default', 'kolbox']

export default function RailHeaderPreview({ variant = 'default' }) {
  /* kolbox (plan-2026-11-18-kolbox-system W31.2 batch 5) */
  if (variant === 'kolbox') return (
    <div className="flex w-60 flex-col">
      <RailHeader variant="kolbox" title="Flow" subtitle="obstacles" actions={<Button variant="kolbox" iconOnly="x" aria-label="Close" />} />
      <RailHeader variant="kolbox" size="sm" title="Untitled" actions={<Button variant="kolbox" iconOnly="panel-left" aria-label="Collapse" />} />
    </div>
  )
  return (
    <div className="dark flex w-[264px] flex-col gap-4 rounded-[var(--kol-float-menu-r)] bg-surface-secondary p-4">
      <RailHeader title="Inspector" />
    </div>
  )
}
