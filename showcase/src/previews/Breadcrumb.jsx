import { Breadcrumb } from '@kolkrabbi/kol-component'

/* `sm` the path in a picker (the UI text), `lg` the browser top bar's path */
export const sizes = ['sm', 'lg']

/* Workspace / Analytics / Overview (the gap map's row 136) */
export default function BreadcrumbPreview({ size = 'sm' }) {
  return <Breadcrumb size={size} items={[{ label: 'Workspace', onPress: () => {} }, { label: 'Analytics', onPress: () => {} }, 'Overview']} />
}
