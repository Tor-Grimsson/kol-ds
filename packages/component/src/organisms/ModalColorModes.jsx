import Button from '../atoms/Button.jsx'
import ModalShell from '../molecules/ModalShell.jsx'
import FullscreenOverlay from '../molecules/FullscreenOverlay.jsx'
import { PaletteGenerator } from './PaletteGenerator.jsx'

export default function ModalColorModes({ onClose, engine, controlSize }) {
  return (
    <FullscreenOverlay open onClose={onClose} closeButton={false} scrim>
      <ModalShell variant="bordered" aria-label="Color Modes" data-editor-keep-selection className="kol-design-editor w-[360px] max-w-full" style={{ boxShadow: 'var(--kol-shadow-float)' }}>
        <div className="relative flex h-10 items-center justify-center border-b border-(--kol-ui-line) px-4">
          <span className="font-sans text-[13px] text-emphasis">Color Modes</span>
          <Button variant="ghost" iconOnly="x" aria-label="Close" onClick={onClose} className="!absolute right-3" />
        </div>
        <PaletteGenerator engine={engine} controlSize={controlSize} />
      </ModalShell>
    </FullscreenOverlay>
  )
}
