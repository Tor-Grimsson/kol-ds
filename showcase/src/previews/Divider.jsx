import { Divider } from '@kolkrabbi/kol-component'

export const stage = 'md'

export const variants = ['horizontal', 'vertical']

export default function DividerPreview({ variant = 'horizontal' }) {
  if (variant === 'vertical') return (
    <div className="flex h-10 items-stretch gap-6">
      <Divider variant="vertical" />
    </div>
  )
  return (
    <div className="flex w-full max-w-xs flex-col gap-6">
      <Divider />
    </div>
  )
}

export function examples({ variant = 'horizontal' }) {
  if (variant === 'vertical') return (
    <div className="flex h-10 items-stretch gap-6">
      <Divider variant="vertical" opacity="24" />
    </div>
  )
  return (
    <div className="flex w-full max-w-xs flex-col gap-6">
      <Divider opacity="24" />
    </div>
  )
}
