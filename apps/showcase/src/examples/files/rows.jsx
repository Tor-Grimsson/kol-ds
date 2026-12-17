import { Files } from '@kolkrabbi/kol-component'
import { OBJECTS } from './data.js'

export const title = 'Rows'
export const text = 'A tree of folders and files with a date and a size. Press a row to pick it; its arrow opens it.'

export default function FilesRows() {
  return <Files objects={OBJECTS} view="rows" className="w-full" />
}
