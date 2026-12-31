import { useState } from 'react'
import { CanvasEditor, Switch } from '@kolkrabbi/kol-component'

export const title = 'Without its edge'
export const text = '`frameGuides={false}` draws neither the edge nor the ratio label, for a preview.'
export const height = 384

export default function Example() {
  const [guides, setGuides] = useState(false)
  return (
    <div className="flex w-full flex-col gap-3">
      <Switch label="Edge and label" checked={guides} onChange={setGuides} />
      <div className="h-72 w-full overflow-hidden rounded-(--kol-radius-8) bg-ui-field">
        <CanvasEditor aspect="16:9" bgColor="var(--kol-surface-primary)" frameGuides={guides}>
          <div className="absolute left-[340px] top-[154px] size-[300px] rounded-full bg-accent-primary" />
        </CanvasEditor>
      </div>
    </div>
  )
}
