import { Breadcrumb } from '@kolkrabbi/kol-component'

export const title = 'Folded middle'
export const text = 'Set `max` and the crumbs in the middle fold into a … that opens a menu of them.'

const PATH = ['Library', 'Photos', '2026', 'Summer', 'Harbour', 'Dawn'].map((label) => ({ label, onPress: () => {} }))

export default function BreadcrumbFolded() {
  return <Breadcrumb size="md" chevron max={3} items={[...PATH, 'IMG_0412.jpg']} />
}
