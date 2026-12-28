import { useState } from 'react'
import { DatabaseSchema } from '@kolkrabbi/kol-database'
import { tables } from './data.js'

export const title = 'Schema'
export const text = 'DatabaseSchema lists the schemas, their tables and each column with its type. `onTable` and `onColumn` get the one you press.'
export const height = 480

export default function Example() {
  const [picked, setPicked] = useState('-')
  return (
    <div className="kol-database flex w-60 flex-col gap-4">
      <div><DatabaseSchema tables={tables} onTable={(table) => setPicked(table.name)} onColumn={(name, table) => setPicked(`${table.name}.${name}`)} /></div>
      <span className="kol-ui-meta text-oq-64" role="status">{picked}</span>
    </div>
  )
}
