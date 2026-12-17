import { MenuNavigation } from '@kolkrabbi/kol-component'

export const title = 'With icons'
export const text = 'Give a link an `icon` and it stands before the title.'

const go = (e) => e.preventDefault()

const ITEMS = [
  {
    label: 'Help',
    links: [
      { icon: 'book-open', title: 'Guides', description: 'Step by step, from the first file.', href: '#', onClick: go },
      { icon: 'search', title: 'Search the docs', description: 'Every page, by its words.', href: '#', onClick: go },
      { icon: 'email', title: 'Write to us', description: 'An answer within a day.', href: '#', onClick: go },
    ],
  },
  { label: 'Pricing', href: '#', onClick: go },
]

export default function MenuNavigationIcons() {
  return <MenuNavigation items={ITEMS} />
}
