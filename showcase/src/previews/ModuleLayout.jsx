import { ModuleFrame, ModuleLayout, ModuleControls, ModuleRow, ModuleJacks, LabeledJack } from '@kolkrabbi/kol-hardware'
import { Knob } from '@kolkrabbi/kol-component'

export const stage = 'md'

/* A 3U body: a row of knobs, a column of controls, the jacks at the foot. */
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
