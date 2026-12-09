import { RackCase, RackRow, RackSlot, RackSlotArrows, ModuleFrame } from '@kolkrabbi/kol-hardware'

export const stage = 'full'

const LABELS = { left: 'Move left', right: 'Move right', up: 'Move up', down: 'Move down' }

/* The move keys on a slot in edit mode: left and right here, the row has no room above or below. */
export default function RackSlotArrowsPreview() {
  return (
    <div className="overflow-x-auto p-4">
      <RackCase hp={24}>
        <RackRow height="1u">
          <div style={{ display: 'flex', width: '100%', height: '100%', gap: 2, alignItems: 'flex-start' }}>
            <RackSlot hp={8} u={1}><ModuleFrame label="LFO" u={1} /></RackSlot>
            <RackSlot hp={8} u={1} overflow>
              <ModuleFrame label="VCA" u={1} editMode onRemove={() => {}} />
              <RackSlotArrows onLeft={() => {}} onRight={() => {}} labels={LABELS} />
            </RackSlot>
            <RackSlot hp={8} u={1}><ModuleFrame label="Mix" u={1} /></RackSlot>
          </div>
        </RackRow>
      </RackCase>
    </div>
  )
}
