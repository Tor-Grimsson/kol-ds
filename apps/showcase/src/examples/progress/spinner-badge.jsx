import { Badge, Spinner } from '@kolkrabbi/kol-component'

export const title = 'Spinner in a badge'
export const text = 'Pass it as the badge\'s `icon`.'

export default function SpinnerBadge() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <Badge icon={<Spinner size={12} />}>Syncing</Badge>
      <Badge variant="secondary" icon={<Spinner size={12} />}>Updating</Badge>
    </div>
  )
}
