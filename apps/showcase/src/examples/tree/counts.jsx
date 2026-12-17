import { Tree } from '@kolkrabbi/kol-component'

export const title = 'Folders with counts'
export const text = 'A `count` stands at the end of its row.'

const ITEMS = [
  { id: 'photos', label: 'Photos', count: 42, children: [
    { id: 'summer', label: 'Summer', icon: 'image', count: 18 },
    { id: 'winter', label: 'Winter', icon: 'image', count: 16 },
    { id: 'studio', label: 'Studio', icon: 'image', count: 8 },
  ] },
  { id: 'documents', label: 'Documents', count: 7, children: [{ id: 'notes', label: 'Notes', icon: 'file' }] },
  { id: 'video', label: 'Video', count: 3, children: [] },
]

export default function TreeCounts() {
  return <Tree items={ITEMS} defaultOpen={['photos']} className="w-64" />
}
