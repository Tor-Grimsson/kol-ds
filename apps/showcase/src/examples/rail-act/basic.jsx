import { RailAct } from '@kolkrabbi/kol-component'

export default function Example() {
  return (
    <div className="flex items-center gap-3">
      <RailAct icon="plus" label="Add a fill" onClick={() => {}} />
      <RailAct icon="settings-sliders" label="Settings" onClick={() => {}} />
      <RailAct icon="eye" label="Hide" reason="Nothing is selected" />
    </div>
  )
}
