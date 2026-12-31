import { useState } from 'react'
import { LabeledControlSection, Tree } from '@kolkrabbi/kol-component'

export const title = 'To place on a canvas'
export const text = 'Groups of rows to press or drag. The drop reads the row by its id.'

const TYPE = 'application/x-insert'
const GROUPS = [
  [{ id: 'title', icon: 'heading', label: 'Title' }, { id: 'heading', icon: 'heading-2', label: 'Heading' }, { id: 'body', icon: 'pilcrow', label: 'Body' }],
  [{ id: 'line', icon: 'line', label: 'Line' }, { id: 'box', icon: 'square', label: 'Box' }],
  [{ id: 'image', icon: 'image', label: 'Image' }],
]

export default function Example() {
  const [placed, setPlaced] = useState('Nothing yet')
  return (
    <div className="flex w-full max-w-lg gap-4">
      <div className="flex w-60 shrink-0 flex-col">
        <LabeledControlSection variant="rail" label="Inserts">
          <Tree groups={GROUPS} dragType={TYPE} onSelect={(row) => setPlaced(row.label)} />
        </LabeledControlSection>
      </div>
      <div className="flex flex-1 items-center justify-center rounded-(--kol-radius-8) bg-ui-field" onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => { e.preventDefault(); const id = e.dataTransfer.getData(TYPE); setPlaced(GROUPS.flat().find((row) => row.id === id)?.label ?? placed) }}>
        <span className="kol-ui-help text-oq-64">{placed}</span>
      </div>
    </div>
  )
}
