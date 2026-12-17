import { Item } from '@kolkrabbi/kol-component'

export const title = 'On a fill'
export const text = 'Without `filled` the row sits on the page and only fills on hover when it can be pressed.'

export default function ItemFilled() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Item icon="folder" title="On the page" description="No fill at rest." />
      <Item filled icon="folder" title="Filled" description="A fill sets it apart." />
    </div>
  )
}
