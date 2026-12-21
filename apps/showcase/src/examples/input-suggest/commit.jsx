import { useState } from 'react'
import { InputSuggest, Tag } from '@kolkrabbi/kol-component'

export const title = 'Many'
export const text = 'With `onCommit`, Enter adds what was typed and a picked row adds itself. The field empties for the next one.'

const TAGS = ['Poster', 'Print', 'Photo', 'Pattern', 'Portrait'].map((t) => ({ value: t, label: t }))

export default function Example() {
  const [text, setText] = useState('')
  const [tags, setTags] = useState(['Print'])
  const add = (t) => { if (!tags.includes(t)) setTags([...tags, t]); setText('') }
  return (
    <div className="flex w-72 flex-col gap-3">
      <InputSuggest size="md" ariaLabel="Add a tag" placeholder="Add a tag" value={text} onChange={setText} onCommit={add} options={TAGS} />
      <div className="flex flex-wrap gap-1">
        {tags.map((t) => <Tag key={t} onRemove={() => setTags(tags.filter((x) => x !== t))}>{t}</Tag>)}
      </div>
    </div>
  )
}
