import { useState } from 'react'
import { Menu, MenuTrigger } from '@kolkrabbi/kol-component'

export const title = 'Pick one'
export const text = 'One row of several is on: `indicator: \'dot\'` marks it. The button keeps its name; to show the value picked on the button, use a MenuDropdown.'

const SORT = ['Name', 'Date added', 'Size']

export default function Example() {
  const [sort, setSort] = useState('Name')
  const items = [{ heading: 'Sort by' }, ...SORT.map((s) => ({ label: s, indicator: s === sort ? 'dot' : undefined, onClick: () => setSort(s) }))]
  return <Menu size="md" items={items} trigger={({ open, props }) => <MenuTrigger size="md" open={open} {...props}>Sort</MenuTrigger>} />
}
