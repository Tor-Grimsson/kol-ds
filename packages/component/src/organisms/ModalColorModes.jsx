import ModalShell from '../molecules/ModalShell.jsx'
import CloseButton from '../molecules/CloseButton.jsx'
import FullscreenOverlay from '../molecules/FullscreenOverlay.jsx'
import { PaletteGenerator } from './PaletteGenerator.jsx'

export default function ModalColorModes({ onClose, engine, controlSize }) {
  return (
    <FullscreenOverlay open onClose={onClose} closeButton={false} scrim>
      <ModalShell variant="bordered" aria-label="Color Modes" data-editor-keep-selection className="kol-design-editor w-[360px] max-w-full" style={{ boxShadow: 'var(--kol-shadow-float)' }}>
        <div className="relative flex h-10 items-center justify-center border-b border-(--kol-ui-line) px-4">
          <span className="font-sans text-[13px] text-emphasis">Color Modes</span>
          <CloseButton onClick={onClose} size="xs" className="!absolute right-3" />
        </div>
        <PaletteGenerator engine={engine} controlSize={controlSize} />
      </ModalShell>
    </FullscreenOverlay>
  )
}
