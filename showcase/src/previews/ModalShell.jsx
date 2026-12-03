import { Button, ModalShell } from '@kolkrabbi/kol-component'

export const stage = 'md'

export const variants = ['lift', 'bordered', 'window']

/* the panel alone, in place — the scrim, portal and keys are the caller's (Modal, Dialog, FullscreenOverlay) */
export default function ModalShellPreview({ variant = 'lift' }) {
  /* window (the shell's own parts, kolbox's until plan-2026-11-29-one-set-fold 1.3): its own header (title, close) and a footer of buttons */
  if (variant === 'window') return <ModalShell title="Popover" onClose={() => {}} footer={<><Button tone="ghost">Cancel</Button><Button tone="primary">Apply</Button></>}><p className="kol-ui-help px-4 pb-4 text-oq-64">The body is the children.</p></ModalShell>
  return (
    <ModalShell variant={variant} className="gap-4 p-5" style={{ width: 360 }}
      header={<p className="kol-eyebrow text-fg-80">Header</p>}
      footer={(
        <div className="flex justify-end gap-2">
          <Button size="sm" tone="ghost">Cancel</Button>
          <Button size="sm" tone="inverted">OK</Button>
        </div>
      )}>
      <p className="kol-mono-12 text-fg-64">The body. Any overlay draws its parts on this one panel.</p>
    </ModalShell>
  )
}
