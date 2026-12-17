import { Fragment } from 'react'
import { Divider, Item } from '@kolkrabbi/kol-component'

export const title = 'List with lines between'
export const text = 'Facts as rows, a label and its value, with a Divider between them.'

const FACTS = [
  ['Paper', 'Cotton rag, 310 g'],
  ['Size', '40 by 50'],
  ['Edition', '12 of 30'],
  ['Signed', 'On the back'],
]

export default function ItemList() {
  return (
    <div className="flex w-full max-w-md flex-col">
      {FACTS.map(([label, value], i) => (
        <Fragment key={label}>
          {i > 0 && <Divider />}
          <Item size="sm" title={label} actions={<span className="kol-field-description tabular-nums">{value}</span>} />
        </Fragment>
      ))}
    </div>
  )
}
