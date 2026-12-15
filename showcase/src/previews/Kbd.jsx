import { Kbd, KbdKeys } from '@kolkrabbi/kol-component'

export const stage = 'hug'

export const sizes = ['md', 'sm']
export const variants = ['default', 'keys']

export default function KbdPreview({ size = 'md', variant = 'default' }) {
  if (variant === 'keys') {
    return <KbdKeys size={size} keys="⌘⇧S" />
  }
  return <span className="flex items-center gap-2 kol-helper-12 text-fg-48"><Kbd size={size} icon="corner-down-left" />Go to page</span>
}

export function examples({ size = 'md', variant = 'default' }) {
  if (variant === 'keys') {
    return (
      <div className="flex items-center gap-6">
        <KbdKeys size={size} keys="⌘K" />
        <span className="flex items-center rounded-[var(--kol-radius-4)] bg-[var(--kol-accent-primary)] px-2 py-1"><KbdKeys size={size} keys="⌘D" onAccent /></span>
      </div>
    )
  }
  return <span className="flex items-center gap-2"><Kbd size={size} icon="command">K</Kbd><Kbd size={size}>Esc</Kbd></span>
}
