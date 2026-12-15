import { ChangeBadge } from '@kolkrabbi/kol-dashboards'

export const stage = 'sm'

export default function ChangeBadgePreview() {
  return <ChangeBadge now={120} then={100} />
}

export function examples() {
  return (
    <div className="flex items-center gap-6">
      <ChangeBadge now={80} then={100} />
      <ChangeBadge now={100} then={100} />
      <ChangeBadge now={58} then={61} lowerIsBetter />
    </div>
  )
}
