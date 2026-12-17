import { PaletteGenerator } from '@kolkrabbi/kol-component'
import { usePaletteEngine } from './engine.js'

export const height = 480

export default function PaletteGeneratorBasic() {
  const engine = usePaletteEngine()
  return (
    <div className="w-80">
      <PaletteGenerator engine={engine} controlSize="md" />
    </div>
  )
}
