import { useState } from 'react'
import { Files, ToggleGroup } from '@kolkrabbi/kol-component'
import { OBJECTS } from './data.js'

export default function FilesBasic() {
  const [view, setView] = useState('rows')
  return (
    <div className="flex w-full flex-col gap-4">
      <ToggleGroup size="md" value={view} onChange={setView} options={[{ value: 'columns', label: 'Columns' }, { value: 'rows', label: 'Rows' }, { value: 'grid', label: 'Grid' }]} />
      <Files size="md" objects={OBJECTS} view={view} />
    </div>
  )
}
