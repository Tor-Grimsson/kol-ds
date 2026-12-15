import { Badge } from '@kolkrabbi/kol-component'

export const variants = ['default', 'secondary', 'outline', 'success', 'warning', 'error', 'info']
export const sizes = ['md', 'xs', 'sm', 'lg']

export default function BadgePreview({ variant = 'default', size = 'md' }) {
  return (
    <Badge variant={variant} size={size}>Badge</Badge>
  )
}

export function examples({ variant = 'default', size = 'md' }) {
  return (
    <>
      <Badge variant={variant} size={size} icon="check">With icon</Badge>
      <Badge variant={variant} size={size}>12</Badge>
    </>
  )
}
