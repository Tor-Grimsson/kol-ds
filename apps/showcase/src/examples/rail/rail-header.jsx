import { Button, RailHeader } from '@kolkrabbi/kol-component'

export const title = 'RailHeader'
export const text = 'The title row of a rail, with a line under the title and its buttons.'

export default function RailHeaderExample() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <RailHeader title="Filters" subtitle="128 files" actions={<Button size="xs" variant="ghost" iconOnly="refresh" aria-label="Reset" />} />
      <RailHeader docked size="sm" title="Untitled poster" subtitle="Saved just now" />
    </div>
  )
}
