import { useState } from 'react'
import { SwatchControls } from '@kolkrabbi/kol-component'

export const title = 'SwatchControls'
export const text = 'The fill and stroke chips with an eyedropper, the top row of a colour rail.'

export default function SwatchSwatchControls() {
  const [fill, setFill] = useState('#F2C14E')
  const [stroke, setStroke] = useState('#1F3A5F')
  const [sample, setSample] = useState('#49A0A2')
  const pick = async () => {
    try { setSample((await new window.EyeDropper().open()).sRGBHex) } catch {}
  }
  return (
    <SwatchControls fillColor={fill} strokeColor={stroke} sampleColor={sample} onPick={pick}
      onSwap={() => { setFill(stroke); setStroke(fill) }} onClear={() => setFill('transparent')} />
  )
}
