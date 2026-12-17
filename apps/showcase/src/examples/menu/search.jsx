import { Menu, MenuTrigger } from '@kolkrabbi/kol-component'

export const title = 'Search'
export const text = 'A field above the rows filters them as you type.'

const ITEMS = ['Amber', 'Blue', 'Coral', 'Green', 'Indigo', 'Lime', 'Orange', 'Rose', 'Teal'].map((c) => ({ label: c }))

export default function MenuSearch() {
  return <Menu size="md" search={{ placeholder: 'Find a colour', empty: 'No colour by that name' }} items={ITEMS}
    trigger={({ open, props }) => <MenuTrigger size="md" chevron open={open} {...props}>Colour</MenuTrigger>} />
}
