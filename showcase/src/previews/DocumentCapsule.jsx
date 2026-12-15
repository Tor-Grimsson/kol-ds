import { DocumentCapsule } from '@kolkrabbi/kol-shell'

const MENU = [{ label: 'Rename', icon: 'pencil', onPress: () => {} }, { label: 'Duplicate', icon: 'layers', onPress: () => {} }, { label: 'Move to…', icon: 'folder', onPress: () => {} }]

export const variants = ['default', 'breadcrumb']

export default function DocumentCapsulePreview({ variant = 'default' }) {
  if (variant === 'breadcrumb') return (
    <DocumentCapsule breadcrumb name="Untitled" onMenu={() => {}} />
  )
  return <DocumentCapsule name="Still in motion" status="✓ Saved" onBack={() => {}} menuItems={MENU} />
}

export function examples({ variant = 'default' }) {
  if (variant === 'breadcrumb') return null
  return (
    <div className="flex flex-wrap items-start gap-8">
      <DocumentCapsule name="Still in motion" status="✓ Saved" onBack={() => {}} menuItems={MENU} surface="glass-dark" />
      <DocumentCapsule name="Still in motion" status="✓ Saved" onBack={() => {}} menuItems={MENU} surface="glass-light" />
    </div>
  )
}
