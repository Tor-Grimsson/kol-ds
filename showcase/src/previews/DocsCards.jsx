import { DocsCards } from '@kolkrabbi/kol-shell'

/* a docs front page's cards, in the docs text style */
const ITEMS = [
  { href: '#install', title: 'Getting started', line: 'Add the packages and import the theme', icon: 'play' },
  { href: '#text', title: 'Writing', line: 'Headings, lists, tables and code', icon: 'file-text' },
  { href: '#parts', title: 'Parts', line: 'The reading page', icon: 'grid' },
]

export default function DocsCardsPreview() {
  return <div data-markdown="docs" className="w-full"><DocsCards items={ITEMS} /></div>
}
