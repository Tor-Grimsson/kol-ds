import { useState } from 'react'
import { Toggle, ToggleGroup } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'

export const title = 'In use'
export const text = 'In a toggle, a group of toggles and a list: the icon takes the ink of its row.'

const FOLDERS = ['Portraits', 'Harbour', 'Prints']

export default function IconLoaderInUse() {
  const [view, setView] = useState('grid')
  const [starred, setStarred] = useState(true)
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <ToggleGroup track size="xs" ariaLabel="View" value={view} onChange={setView}
          options={[{ value: 'grid', icon: 'grid-two-by-two', ariaLabel: 'Grid' }, { value: 'list', icon: 'list-bullet', ariaLabel: 'List' }]} />
        <Toggle plain tone="starred" icon="star" iconOn="star-solid" label="Star" pressed={starred} onChange={setStarred} />
      </div>
      <ul className="m-0 flex list-none flex-col gap-1 p-0">
        {FOLDERS.map((f) => (
          <li key={f} className="kol-ui-body flex items-center gap-2 text-body">
            <IconLoader name="folder" variant="solid" size={16} className="shrink-0 text-oq-48" />
            {f}
          </li>
        ))}
      </ul>
    </div>
  )
}
