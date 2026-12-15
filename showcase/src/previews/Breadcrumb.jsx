import { Breadcrumb } from '@kolkrabbi/kol-component'

export const sizes = ['sm', 'lg']

export default function BreadcrumbPreview({ size = 'sm' }) {
  return <Breadcrumb size={size} items={[{ label: 'Workspace', onPress: () => {} }, { label: 'Analytics', onPress: () => {} }, 'Overview']} />
}
