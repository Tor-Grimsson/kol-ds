import { ControlKnob, LabeledJack, ModuleControls, ModuleFrame, ModuleJacks, ModuleLayout, ModuleRow } from '@kolkrabbi/kol-hardware'


export const stage = 'md'

export default function ModuleLayoutPreview() {
  return (
    <div className="w-40" style={{ height: 416 }}>
      <ModuleFrame label="Mix" enabled>
        <ModuleLayout variant="3u">
          <ModuleRow>
            <ControlKnob variant="panel" value={40} label="a" size="sm" />
            <ControlKnob variant="panel" value={70} label="b" size="sm" />
          </ModuleRow>
          <ModuleControls>
            <ControlKnob variant="panel" value={55} label="level" size="md" />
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
