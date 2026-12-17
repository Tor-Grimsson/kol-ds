import { Badge } from '@kolkrabbi/kol-component'

export const title = 'Icon'
export const text = 'Pass an icon name with `icon`.'

export default function BadgeIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge variant="success" icon="check">Published</Badge>
      <Badge variant="secondary" icon="clock">Scheduled</Badge>
      <Badge variant="error" icon="alert-triangle">Failed</Badge>
    </div>
  )
}
