import { useState } from 'react'
import { Eyedropper, SwatchStack } from '@kolkrabbi/kol-component'

export const title = 'With an eyedropper'
export const text = 'The fill and stroke chips with an eyedropper, the top row of a colour rail.'

export default function Example() {
  const [fill, setFill] = useState('#F2C14E')
  const [stroke, setStroke] = useState('#1F3A5F')
  const [sample, setSample] = useState('#49A0A2')
  const pick = async () => {
    try { setSample((await new window.EyeDropper().open()).sRGBHex) } catch {}
  }
  return (
    <SwatchStack fillColor={fill} strokeColor={stroke} onSwap={() => { setFill(stroke); setStroke(fill) }} onClear={() => setFill('transparent')}>
      <Eyedropper sampleColor={sample} onPick={pick} />
    </SwatchStack>
  )
}
