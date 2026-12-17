import { useState } from 'react'
import { Swatch, HARMONIES, PaletteHarmonyWheel, ToggleGroup, harmonyColors } from '@kolkrabbi/kol-component'

export const title = 'PaletteHarmonyWheel'
export const text = 'Drag the ring to turn the hue. The colours follow the harmony you pick.'
export const height = 384

export default function PaletteGeneratorHarmonyWheel() {
  const [harmony, setHarmony] = useState('analogous')
  const [hue, setHue] = useState(200)
  const colors = harmonyColors(hue, harmony, { saturation: 60, lightness: 55 })
  return (
    <div className="flex flex-col items-center gap-4">
      <PaletteHarmonyWheel size={200} hue={hue} harmony={harmony} saturation={60} lightness={55} onHueChange={setHue} />
      <div className="flex gap-2">
        {colors.map((hex, i) => <Swatch key={i} hex={hex} size={32} title={hex} />)}
      </div>
      <ToggleGroup size="md" ariaLabel="Harmony" value={harmony} onChange={setHarmony} options={HARMONIES.slice(0, 4).map((h) => ({ value: h.id, label: h.label.split(' ')[0] }))} />
    </div>
  )
}
