import { MobileEmptyState } from '@kolkrabbi/kol-component'

/* kol-fxr's empty states (plan-2026-12-08-ds-owns-the-ui 3.2): Recents' compact one and Mirror's */
export default function MobileEmptyStatePreview() {
  return (
    <div className="flex flex-col items-center gap-8">
      <MobileEmptyState compact icon="folder" title="No files found" lines={['Could not find any files associated', 'with this project.']} />
      <MobileEmptyState icon="cursor-click" iconSize={61} title="Select a frame or component" lines={['Click a top-level frame or component on', 'computer to get started.']} />
    </div>
  )
}
