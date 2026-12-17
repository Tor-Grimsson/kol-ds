import { Button, ModalShell } from '@kolkrabbi/kol-component'

export const title = 'In place'
export const text = 'ModalShell on its own draws the window without the dim, for a window you place yourself.'

export default function ModalShellInPlace() {
  return (
    <ModalShell title="Export" width={320} onClose={() => {}}
      footer={<><Button variant="secondary" size="xs">Cancel</Button><Button variant="primary" size="xs">Export</Button></>}>
      <p className="kol-panel-shell-body m-0 px-4 pb-4">Three frames, as PNG at twice their size.</p>
    </ModalShell>
  )
}
