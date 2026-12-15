import { ExhibitSidebar } from '@kolkrabbi/kol-workshop'

export const stage = 'sm'

export default function ExhibitSidebarPreview() {
  return (
    <ExhibitSidebar
      basePath="/components"
      sections={[{ id: 'overview', title: 'Overview', level: 2 }, { id: 'cards', title: 'Cards', level: 2 }]}
      links={[{ id: 'setup', label: 'Setup' }, { id: 'data', label: 'Data' }]}
    />
  )
}
