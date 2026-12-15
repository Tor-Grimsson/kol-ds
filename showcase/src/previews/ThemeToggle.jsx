import { ThemeToggle } from '@kolkrabbi/kol-framework'

export const variants = ['button', 'flush']
export const tones = ['default', 'primary', 'secondary', 'inverted', 'outline', 'ghost', 'sunken']
export const sizes = ['md', 'sm', 'lg']

export default function ThemeTogglePreview({ variant = 'button', tone = 'default', size = 'md' }) {
  return <ThemeToggle variant={variant} tone={tone} size={size} />
}

export function examples({ variant = 'button', tone = 'default', size = 'md' }) {
  return <ThemeToggle variant={variant} tone={tone} size={size} fill="none" label={false} />
}
