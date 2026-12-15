import { Textarea } from '@kolkrabbi/kol-component'

export const stage = 'md'

export const variants = ['filled', 'outline']
export const sizes = ['sm', 'md', 'lg', 'xs']

export default function TextareaPreview({ variant = 'filled', size = 'sm' }) {
  return <Textarea variant={variant} size={size} placeholder={variant} />
}

export function Card() {
  return (
    <div className="w-full max-w-xs">
      <Textarea variant="filled" size="sm" placeholder="Textarea" />
    </div>
  )
}
