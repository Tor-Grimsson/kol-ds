import { useState } from 'react'
import { CanvasEditor, ToggleGroup } from '@kolkrabbi/kol-component'

export const title = 'Letterbox'
export const text = 'Without `panEnabled` the frame only fits its box, at the `aspect` you pick.'
export const height = 384

const ASPECTS = ['1:1', '4:5', '9:16', '16:9'].map((a) => ({ value: a, label: a }))

export default function CanvasLetterbox() {
  const [aspect, setAspect] = useState('4:5')
  return (
    <div className="flex w-full flex-col gap-3">
      <ToggleGroup track ariaLabel="Aspect" value={aspect} onChange={(v) => v && setAspect(v)} options={ASPECTS} className="self-start" />
      <div className="h-64 w-full overflow-hidden rounded-(--kol-radius-8) bg-ui-field">
        <CanvasEditor aspect={aspect} bgColor="var(--kol-surface-primary)" />
      </div>
    </div>
  )
}
