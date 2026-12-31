import { FilesList } from '@kolkrabbi/kol-component'
import { FILES } from './data.js'

export default function Example() {
  return <FilesList rows={FILES} className="w-full" />
}
