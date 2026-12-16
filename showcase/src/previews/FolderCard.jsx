import { useState } from 'react'
import { FolderCard } from '@kolkrabbi/kol-component'

export const frame = 200

const COVER = '/samples/photos/'

export default function FolderCardPreview() {
  const [starred, setStarred] = useState({ a: true })
  const star = (f) => setStarred((s) => ({ ...s, [f.id]: !s[f.id] }))
  return (
    <div className="grid w-full max-w-[640px] grid-cols-2 gap-4">
      <FolderCard folder={{ id: 'a', name: 'Posters', modified: Date.now() - 36e5, starred: starred.a, covers: [`${COVER}tt-01.jpg`, `${COVER}tt-02.jpg`] }} onStar={star} onOpen={() => {}} />
    </div>
  )
}

export function examples() {
  const [starred, setStarred] = useState({})
  const star = (f) => setStarred((s) => ({ ...s, [f.id]: !s[f.id] }))
  return (
    <div className="grid w-full max-w-[640px] grid-cols-2 gap-4">
      <FolderCard folder={{ id: 'b', name: 'Drafts', icon: 'folder', modified: Date.now() - 3 * 864e5, starred: starred.b }} onStar={star} onOpen={() => {}} />
    </div>
  )
}
