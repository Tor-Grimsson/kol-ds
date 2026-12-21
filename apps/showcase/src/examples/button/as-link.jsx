import { Link } from 'react-router-dom'
import { Button } from '@kolkrabbi/kol-component'

export const title = 'As link'
export const text = 'With an `href` the button is a link. Pass the router Link as `linkComponent`.'

export default function Example() {
  return (
    <Button size="md" variant="inverse" href="/components/link-preview" linkComponent={Link}>Link</Button>
  )
}
