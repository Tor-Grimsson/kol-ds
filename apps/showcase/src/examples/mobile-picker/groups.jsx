import { useState } from 'react'
import { MobilePicker } from '@kolkrabbi/kol-shell'

export const title = 'Groups'
export const text = 'Several lists stand in one rail, each under its title.'

const TYPES = ['All', 'Images', 'Video'].map((t) => ({ value: t, label: t }))
const SORTS = ['Name', 'Date'].map((s) => ({ value: s, label: s }))

export default function Example() {
  const [type, setType] = useState('All')
  const [sort, setSort] = useState('Name')
  return (
    <div data-density="phone">
      <MobilePicker icon="filter" label="Filter and sort" groups={[
        { title: 'Type', options: TYPES, value: type, onPick: setType },
        { title: 'Sort by', options: SORTS, value: sort, onPick: setSort },
      ]} />
    </div>
  )
}
