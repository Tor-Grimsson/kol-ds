import { Badge } from '@kolkrabbi/kol-component'

export const variants = ['success', 'warning', 'critical']
const ICON = { success: 'check', warning: 'alert-triangle', critical: 'x' }
const TEXT = { success: 'Verified', warning: 'Pending', critical: 'Failed' }

export default function BadgeWithIconPreview({ variant = 'success' }) {
  return <Badge variant={variant} icon={ICON[variant]}>{TEXT[variant]}</Badge>
}
