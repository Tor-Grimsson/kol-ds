import { MenuNavigation } from '@kolkrabbi/kol-component'

const go = (e) => e.preventDefault()

const ITEMS = [
  {
    label: 'Shop',
    columns: 2,
    links: [
      { title: 'Prints', description: 'Signed photographs on cotton paper.', href: '#', onClick: go },
      { title: 'Books', description: 'The studio\'s books, bound by hand.', href: '#', onClick: go },
      { title: 'Frames', description: 'Oak and white, in four sizes.', href: '#', onClick: go },
      { title: 'Gift cards', description: 'Any amount, sent by email.', href: '#', onClick: go },
    ],
  },
  {
    label: 'Studio',
    links: [
      { title: 'About', description: 'Who we are and how we work.', href: '#', onClick: go },
      { title: 'Journal', description: 'Notes from the darkroom.', href: '#', onClick: go },
      { title: 'Visit', description: 'Open Friday to Sunday.', href: '#', onClick: go },
    ],
  },
  { label: 'Contact', href: '#', onClick: go },
]

export default function MenuNavigationBasic() {
  return <MenuNavigation items={ITEMS} />
}
