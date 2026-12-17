import { useState } from 'react'
import { CanvasEditor } from '@kolkrabbi/kol-component'

export const height = 384

export default function CanvasBasic() {
  const [guides, setGuides] = useState({ h: [304], v: [540] })
  return (
    <div className="h-80 w-full overflow-hidden rounded-(--kol-radius-8) bg-ui-field">
      <CanvasEditor aspect="16:9" panEnabled bgColor="var(--kol-surface-primary)" guides={guides} setGuides={setGuides}>
        <div className="absolute left-[340px] top-[154px] size-[300px] rounded-full bg-accent-primary" />
      </CanvasEditor>
    </div>
  )
}
