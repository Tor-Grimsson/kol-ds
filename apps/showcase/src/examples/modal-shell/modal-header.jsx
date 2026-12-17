import { ModalHeader, ModalShell } from '@kolkrabbi/kol-component'

export const title = 'ModalHeader'
export const text = 'The top row of a menu, with a picture and a name, or of a window that shows a file.'

export default function ModalShellHeader() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <ModalShell className="p-1"><ModalHeader avatar="NK" title="Nora Karlsdóttir" /></ModalShell>
      <ModalShell><ModalHeader title="poster-final.png" meta="2400 × 3200" nav={{ index: 0, total: 3, onPrev: () => {}, onNext: () => {} }} onClose={() => {}} /></ModalShell>
    </div>
  )
}
