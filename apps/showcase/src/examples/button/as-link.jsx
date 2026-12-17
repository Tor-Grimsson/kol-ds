import { Link } from 'react-router-dom'
import { Button } from '@kolkrabbi/kol-component'

export const title = 'As link'
export const text = 'With an `href` the button is a link. Pass the router Link as `linkComponent`.'

export default function ButtonAsLink() {
  return (
    <Button size="md" variant="primary" href="/components/link" linkComponent={Link}>Link</Button>
  )
}
