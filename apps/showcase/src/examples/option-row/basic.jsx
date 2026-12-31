import { useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { ModalShell, OptionRow } from '@kolkrabbi/kol-component'

export const height = 384

const ROWS = [['Color', 'palette'], ['Effects', 'sparkles'], ['Generative', 'blend'], ['Vector', 'bezier'], ['Composition', 'layers']]

export default function Example() {
  const [title, setTitle] = useState('Labs')
  return (
    <ModalShell title={title} width={320}>
      <div className="flex flex-col gap-2 px-4 pb-4">
        {ROWS.map(([label, icon]) => (
          <OptionRow key={label} as="button" icon={icon} label={label} trailing={<IconLoader name={icon} size={16} />} onClick={() => setTitle(label)} />
        ))}
      </div>
    </ModalShell>
  )
}
