import { Breadcrumb } from '@kolkrabbi/kol-component'

export default function BreadcrumbBasic() {
  return <Breadcrumb size="md" chevron max={3} items={[{ label: 'Home', onPress: () => {} }, { label: 'Shop', onPress: () => {} }, { label: 'Prints', onPress: () => {} }, 'Harbour at dawn']} />
}
