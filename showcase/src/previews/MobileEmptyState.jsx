import { MobileEmptyState } from '@kolkrabbi/kol-component'

export default function MobileEmptyStatePreview() {
  return <MobileEmptyState compact icon="folder" title="No files found" lines={['Could not find any files associated', 'with this project.']} />
}

export function examples() {
  return (
    <div className="flex flex-col items-center gap-8">
      <MobileEmptyState icon="cursor-click" iconSize={61} title="Select a frame or component" lines={['Click a top-level frame or component on', 'computer to get started.']} />
    </div>
  )
}
