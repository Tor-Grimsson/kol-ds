import { Breadcrumb } from '@kolkrabbi/kol-component'

export const title = 'Slash'
export const text = 'Without `chevron` a slash stands between the crumbs.'

export default function Example() {
  return <Breadcrumb size="md" items={[{ label: 'Home', onPress: () => {} }, { label: 'Shop', onPress: () => {} }, { label: 'Prints', onPress: () => {} }, 'Harbour at dawn']} />
}
