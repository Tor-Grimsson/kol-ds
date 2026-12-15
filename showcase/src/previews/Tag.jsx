import { Tag } from '@kolkrabbi/kol-component'

export const variants = ['primary', 'secondary', 'inverse']
export const sizes = ['sm', 'md', 'lg', 'xs']

export default function TagPreview({ variant = 'primary', size = 'sm' }) {
  return <Tag variant={variant} size={size}>design</Tag>
}

export function examples({ variant = 'primary', size = 'sm' }) {
  return (
    <>
      <Tag variant={variant} size={size}>system</Tag>
      <Tag variant={variant} size={size} hash={false}>plain</Tag>
      <Tag variant={variant} size={size} onRemove={() => {}}>removable</Tag>
    </>
  )
}
