import { Textarea } from '@kolkrabbi/kol-component'

export const stage = 'md'

export const variants = ['primary', 'outline']
export const sizes = ['sm', 'md', 'lg', 'xs']

export default function TextareaPreview({ variant = 'primary', size = 'xs' }) {
  return <Textarea variant={variant} size={size} placeholder={variant} />
}

export function Card() {
  return (
    <div className="w-full max-w-xs">
      <Textarea variant="primary" size="xs" placeholder="Textarea" />
    </div>
  )
}
