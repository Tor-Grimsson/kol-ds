import { NavRow } from '@kolkrabbi/kol-component'

export const title = 'Link'
export const text = 'With `href` the row is a link. Pass your router\'s Link as `linkComponent`.'

export default function NavRowLink() {
  return (
    <nav className="flex w-56 flex-col gap-px">
      <NavRow size="md" href="#" icon="book-open" label="Guides" />
      <NavRow size="md" href="#" icon="help-circle" label="Help" />
    </nav>
  )
}
