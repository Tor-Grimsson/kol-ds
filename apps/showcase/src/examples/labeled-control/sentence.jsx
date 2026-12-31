import { useState } from 'react'
import { LabeledControl, LabeledControlSection, Switch } from '@kolkrabbi/kol-component'

export const title = 'A sentence and a switch'
export const text = 'In a rail. `sentence` lets the words wrap, puts the `description` after them on the same line and the switch at the end.'

export default function Example() {
  const [on, setOn] = useState({ bar: true, bowl: true, dot: false })
  const row = (key, label, description) => (
    <LabeledControl sentence label={label} description={description}>
      <Switch size="xs" checked={on[key]} onChange={(next) => setOn((all) => ({ ...all, [key]: next }))} />
    </LabeledControl>
  )
  return (
    <div className="w-80" data-rail="right">
      <LabeledControlSection variant="editor" label="Relations">
        {row('bar', 'The bar is as wide as the stem', on.bar ? '(could not hold)' : undefined)}
        {row('bowl', 'The bowl touches the stem')}
        {row('dot', 'The dot and the bowl share a centre')}
      </LabeledControlSection>
    </div>
  )
}
