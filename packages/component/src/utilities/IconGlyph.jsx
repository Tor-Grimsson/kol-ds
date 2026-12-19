import { IconLoader } from '@kolkrabbi/kol-icons'

export default function IconGlyph({ name, size = 16, className = '' }) {
  const chevron = name?.startsWith('chevron-')
  return <IconLoader name={name} size={chevron ? 'var(--kol-chevron, 12px)' : size} className={`${chevron ? 'kol-chevron' : 'kol-icon-hairline'} shrink-0 ${className}`} />
}
