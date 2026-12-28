import { FileTable } from '@kolkrabbi/kol-component'
import { FILES } from './data.js'

export default function Example() {
  return <FileTable rows={FILES} className="w-full" />
}
