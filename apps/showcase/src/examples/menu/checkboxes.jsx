import { useState } from 'react'
import { Menu, MenuTrigger } from '@kolkrabbi/kol-component'

export const title = 'Checkboxes'
export const text = 'Rows with `checked` turn on and off. `closeOnSelect={false}` keeps the menu open while you do.'

const SHOWN = ['Rulers', 'Guides', 'Grid']

export default function MenuCheckboxes() {
  const [on, setOn] = useState(['Rulers'])
  const items = SHOWN.map((name) => ({ label: name, checked: on.includes(name), onClick: () => setOn(on.includes(name) ? on.filter((x) => x !== name) : [...on, name]) }))
  return <Menu size="md" closeOnSelect={false} items={items} trigger={({ open, props }) => <MenuTrigger size="md" chevron open={open} {...props}>View</MenuTrigger>} />
}
