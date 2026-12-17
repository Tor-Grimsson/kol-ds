import { useState } from 'react'
import { Eyedropper } from '@kolkrabbi/kol-component'

export default function EyedropperBasic() {
  const [sample, setSample] = useState('#D65D0E')
  const pick = async () => {
    try { setSample((await new window.EyeDropper().open()).sRGBHex) } catch {}
  }
  return (
    <div className="flex items-center gap-3">
      <Eyedropper sampleColor={sample} onPick={pick} />
      <span className="kol-field-description tabular-nums">{sample.toUpperCase()}</span>
    </div>
  )
}
