import { FileTable } from '@kolkrabbi/kol-component'
import { FILES } from './data.js'

export const title = 'Drop a column'
export const text = 'Leave a column out of `columns` and it is not drawn. Here Created is gone.'

const COLUMNS = [{ accessor: 'name' }, { accessor: 'modified' }, { accessor: 'active' }]

export default function Example() {
  return <FileTable rows={FILES} columns={COLUMNS} className="w-full" />
}
