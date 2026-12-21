import { Knob, LabeledJack, ModuleControls, ModuleFrame, ModuleJacks, ModuleLayout, ModuleRow } from '@kolkrabbi/kol-hardware'


export const stage = 'md'

export default function ModuleLayoutPreview() {
  return (
    <div className="w-40" style={{ height: 416 }}>
      <ModuleFrame label="Mix" enabled>
        <ModuleLayout variant="3u">
          <ModuleRow>
            <Knob variant="panel" value={40} label="a" size="sm" />
            <Knob variant="panel" value={70} label="b" size="sm" />
          </ModuleRow>
          <ModuleControls>
            <Knob variant="panel" value={55} label="level" size="md" />
          </ModuleControls>
          <ModuleJacks>
            <LabeledJack type="in" label="in" />
            <LabeledJack type="out" label="out" />
          </ModuleJacks>
        </ModuleLayout>
      </ModuleFrame>
    </div>
  )
}
