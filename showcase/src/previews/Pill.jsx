import { Pill } from '@kolkrabbi/kol-component'

export const variants = ['primary', 'secondary', 'outline', 'subtle', 'inverse']
export const sizes = ['sm', 'md', 'lg']

export default function PillPreview({ variant = 'primary', size = 'sm' }) {
  return <Pill variant={variant} size={size}>Category</Pill>
}

export function examples({ variant = 'primary', size = 'sm' }) {
  return <Pill variant={variant} size={size}>Status word</Pill>
}

export function Card() {
  return <Pill>Primary</Pill>
}
