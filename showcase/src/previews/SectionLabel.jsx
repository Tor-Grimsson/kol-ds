import { SectionLabel } from '@kolkrabbi/kol-component'

export const stage = 'sm'

export const sizes = ['md', 'sm', 'lg']
export const variants = ['default']

export default function SectionLabelPreview({ size = 'md', variant = 'default' }) {
  return (
    <SectionLabel text="COLLECTIONS" size={size} />
  )
}
