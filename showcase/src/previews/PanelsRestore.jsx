import { PanelsRestore } from '@kolkrabbi/kol-shell'

const PANELS = [{ label: 'Side panel', icon: 'panel-right', onPress: () => {} }, { label: 'Task index', icon: 'list-bullet', onPress: () => {} }]

export default function PanelsRestorePreview() {
  return (
    <div className="flex flex-wrap items-start gap-8">
      <PanelsRestore items={PANELS} />
    </div>
  )
}

export function examples() {
  return (
    <div className="flex flex-wrap items-start gap-8">
      <PanelsRestore items={PANELS} surface="glass-dark" />
      <PanelsRestore items={PANELS} surface="glass-light" />
    </div>
  )
}
