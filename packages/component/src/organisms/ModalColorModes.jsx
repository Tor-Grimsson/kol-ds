import ModalShell from '../molecules/ModalShell.jsx'
import CloseButton from '../molecules/CloseButton.jsx'
import FullscreenOverlay from '../molecules/FullscreenOverlay.jsx'
import { PaletteBody } from './PaletteBody.jsx'

/* ModalColorModes — the palette generator as a modal, lifted from kol-fxr (editor/color/ModalColorModes.jsx,
   plan-2026-12-08-ds-owns-the-ui 3.2): a 360 window titled Color Modes over a scrim the canvas shows through, its body
   PaletteBody. The caller opens it (fxr: its `kol:open-color-modes` event) and closes it through `onClose`; `engine` and
   `controlSize` go to PaletteBody. */
export default function ModalColorModes({ onClose, engine, controlSize }) {
  return (
    <FullscreenOverlay open onClose={onClose} closeButton={false} scrim>
      {/* keep-selection: the overlay portals outside the shell, and the canvas's click-away would
          otherwise deselect the generator this window applies to */}
      <ModalShell variant="bordered" aria-label="Color Modes" data-editor-keep-selection className="kol-design-editor w-[360px] max-w-full" style={{ boxShadow: 'var(--kol-shadow-float)' }}>
        <div className="relative flex h-10 items-center justify-center border-b border-(--kol-ui-line) px-4">
          <span className="font-sans text-[13px] text-emphasis">Color Modes</span>
          <CloseButton onClick={onClose} size="sm" className="!absolute right-3" />
        </div>
        <PaletteBody engine={engine} controlSize={controlSize} />
      </ModalShell>
    </FullscreenOverlay>
  )
}
