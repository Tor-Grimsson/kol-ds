import { Button, ModalShell } from '@kolkrabbi/kol-component'

export const stage = 'md'

export const variants = ['lift', 'bordered', 'window']

export default function ModalShellPreview({ variant = 'lift' }) {
  if (variant === 'window') return <ModalShell title="Popover" onClose={() => {}} footer={<><Button tone="ghost">Cancel</Button><Button tone="accent">Apply</Button></>}><p className="kol-ui-help px-4 pb-4 text-oq-64">The body is the children.</p></ModalShell>
  return (
    <ModalShell variant={variant} className="gap-4 p-5" style={{ width: 360 }}
      header={<p className="kol-eyebrow text-fg-80">Header</p>}
      footer={(
        <div className="flex justify-end gap-2">
          <Button size="sm" tone="ghost">Cancel</Button>
          <Button size="sm">OK</Button>
        </div>
      )}>
      <p className="kol-mono-12 text-fg-64">The body. Any overlay draws its parts on this one panel.</p>
    </ModalShell>
  )
}
