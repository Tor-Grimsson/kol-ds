import { Button, PanelShell } from '@kolkrabbi/kol-component'

export const stage = 'md'

export default function PanelShellPreview() {
  return (
    <PanelShell title="Export" onClose={() => {}} footer={<><Button variant="ghost">Cancel</Button><Button variant="accent">Export</Button></>}>
      <p className="kol-ui-help px-4 pb-4 text-oq-64">The selected frames are saved as PNG at 2x.</p>
    </PanelShell>
  )
}
