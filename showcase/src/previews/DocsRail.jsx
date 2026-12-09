import { useState } from 'react'
import { DocsRail } from '@kolkrabbi/kol-shell'

/* a docs page's left rail: the filter, a section, two groups */
const SECTIONS = [
  { label: 'Guide', groups: [
    { slug: 'start', title: 'Getting started', icon: 'play', pages: [
      { href: '#install', title: 'Install', description: 'Add the packages and import the theme' },
      { href: '#first-page', title: 'Your first page', description: 'A page from parts' },
    ] },
    { slug: 'write', title: 'Writing', icon: 'file-text', pages: [
      { href: '#text', title: 'Text and blocks', description: 'Headings, lists, tables and code' },
    ] },
  ] },
]

export default function DocsRailPreview() {
  const [current, setCurrent] = useState('#install')
  return (
    <div className="h-[360px]" onClick={(e) => { const a = e.target.closest('a'); if (a) { e.preventDefault(); setCurrent(a.getAttribute('href')) } }}>
      <DocsRail sections={SECTIONS} current={current} />
    </div>
  )
}
