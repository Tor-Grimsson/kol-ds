import { Files } from '@kolkrabbi/kol-component'
import { OBJECTS } from './data.js'

export const title = 'Columns'
export const text = 'One column a folder, as Finder does, with the picked file shown at the end.'
export const height = 480

export default function FilesColumns() {
  return <Files objects={OBJECTS} view="columns" className="w-full" />
}
