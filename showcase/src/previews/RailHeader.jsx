import { Button, RailHeader } from '@kolkrabbi/kol-component'

export const stage = 'hug'

/* RailHeader — the default (the rail kit's title line) */
export const variants = ['default', 'docked']

export default function RailHeaderPreview({ variant = 'default' }) {
  /* docked (kolbox's header, a plain boolean since plan-2026-11-29-one-set-fold W4 run 1) */
  if (variant === 'docked') return (
    <div className="flex w-60 flex-col">
      <RailHeader docked title="Flow" subtitle="obstacles" actions={<Button variant="kolbox" iconOnly="x" aria-label="Close" />} />
      <RailHeader docked size="sm" title="Untitled" actions={<Button variant="kolbox" iconOnly="panel-left" aria-label="Collapse" />} />
    </div>
  )
  return (
    <div className="dark flex w-[264px] flex-col gap-4 rounded-[var(--kol-float-menu-r)] bg-surface-secondary p-4">
      <RailHeader title="Inspector" />
    </div>
  )
}
