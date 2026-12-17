import { Item } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'

export const title = 'Link'
export const text = 'With `href` the whole row is a link. Pass `linkComponent` for a router.'

export default function ItemLink() {
  return (
    <div className="flex w-full max-w-md flex-col gap-1">
      <Item href="#" title="Read the guide" description="How to set up your first project."
        actions={<IconLoader name="chevron-right" size={16} className="text-(--kol-ui-icon)" />} />
      <Item href="#" title="Ask for help" description="Write to us and we answer within a day."
        actions={<IconLoader name="arrow-up-right" size={16} className="text-(--kol-ui-icon)" />} />
    </div>
  )
}
