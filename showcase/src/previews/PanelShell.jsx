import { Button, PanelShell } from '@kolkrabbi/kol-component'

export const stage = 'md'

/* the window alone, in place: a title, the close, the body and a footer of buttons */
export default function PanelShellPreview() {
  return (
    <PanelShell title="Export" onClose={() => {}} footer={<><Button tone="ghost">Cancel</Button><Button tone="primary">Export</Button></>}>
      <p className="kol-ui-help px-4 pb-4 text-oq-64">The selected frames are saved as PNG at 2x.</p>
    </PanelShell>
  )
}
