import { Files } from '@kolkrabbi/kol-component'
import { OBJECTS } from './data.js'

export const title = 'Grid'
export const text = 'Solid folders and pictures. Double click a folder to go in; the path above goes back.'
export const height = 480

export default function FilesGrid() {
  return <Files objects={OBJECTS} view="grid" className="w-full" />
}
