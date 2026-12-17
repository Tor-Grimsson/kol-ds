import { Badge } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'

export const title = 'Link'
export const text = 'With `href` the badge is a link. Pass `linkComponent` for a router.'

export default function BadgeLink() {
  return (
    <Badge variant="secondary" href="#">
      Release notes
      <IconLoader name="arrow-up-right" size={14} />
    </Badge>
  )
}
