import { Badge, Spinner } from '@kolkrabbi/kol-component'

export const title = 'Spinner'
export const text = 'Put a Spinner in `icon` while the thing it names is still running.'

export default function BadgeSpinner() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge variant="secondary" icon={<Spinner size={12} />}>Uploading</Badge>
      <Badge variant="info" icon={<Spinner size={12} />}>Syncing</Badge>
    </div>
  )
}
