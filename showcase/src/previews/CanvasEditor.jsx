import { useState } from 'react'
import { CanvasEditor, SelectionOverlay } from '@kolkrabbi/kol-component'

export const stage = 'lg'

const BOX = { x: 120, y: 150, w: 420, h: 420 }

export default function CanvasEditorPreview() {
  const [guides, setGuides] = useState({ h: [270], v: [540] })

  return (
    <div className="flex flex-col gap-3">
      <div className="h-[420px] w-full overflow-hidden rounded border border-fg-16 bg-fg-04">
        <CanvasEditor
          aspect="1:1"
          guideColor="var(--kol-surface-on-primary)"
          panEnabled
          guides={guides}
          setGuides={setGuides}
          backdrop={
            <div
              className="absolute"
              style={{
                left: '-200%', top: '-200%', width: '500%', height: '500%',
                background: 'var(--kol-fg-02)',
              }}
            />
          }
        >
          <div
            style={{
              position: 'absolute',
              left: BOX.x, top: BOX.y, width: BOX.w, height: BOX.h,
              background: 'var(--kol-accent-primary)',
              borderRadius: 8,
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: 520, top: 520, width: 440, height: 340,
              border: '3px solid var(--kol-surface-on-primary)',
              borderRadius: 8,
            }}
          />
          <SelectionOverlay box={BOX} />
        </CanvasEditor>
      </div>
      <span className="kol-mono-10 text-meta">
        Space+drag pans, ⌘ wheel zooms at the pointer, ⌘0 resets, drag off a ruler for a guide, F toggles fps
      </span>
    </div>
  )
}
