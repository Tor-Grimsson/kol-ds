import { useState } from 'react'
import { Button, FieldPair, Input, LabeledControlSection } from '@kolkrabbi/kol-component'

export const title = 'FieldPair, its own columns'
export const text = 'In a Rail every row keeps room for icons at its end. `columns="own"` lets one row leave that grid: two fields run the full width, and with `trailing` the last column is as wide as what is in it.'

const field = (prefix, label, value, onCommit) => <Input size="xs" width="100%" prefix={prefix} aria-label={label} value={value} onCommit={onCommit} />

export default function Example() {
  const [v, setV] = useState({ x: '40', y: '120', line: '1.4', space: '0' })
  const set = (key) => (next) => setV((all) => ({ ...all, [key]: next }))
  return (
    <div className="w-60" data-rail="right">
      <LabeledControlSection variant="editor" label="Text">
        <FieldPair first={field('X', 'X', v.x, set('x'))} second={field('Y', 'Y', v.y, set('y'))} />
        <FieldPair columns="own" first={field('L', 'Line height', v.line, set('line'))} second={field('S', 'Letter spacing', v.space, set('space'))} />
        <FieldPair columns="own" span first={field('#', 'Fill', 'C2410C')}
          trailing={<><Button iconOnly="eye-on" aria-label="Hide fill" /><Button iconOnly="minus" aria-label="Remove fill" /><Button iconOnly="plus" aria-label="Add key" /></>} />
      </LabeledControlSection>
    </div>
  )
}
