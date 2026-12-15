import { RackCase, RackRow, RackSlot, ModuleFrame } from '@kolkrabbi/kol-hardware'

export const stage = 'full'

function Row({ hps }) {
  return (
    <div className="overflow-x-auto">
      <RackCase hp={40}>
        <RackRow height="1u">
          <div style={{ display: 'flex', width: '100%', height: '100%', gap: 2, alignItems: 'flex-start' }}>
            {hps.map((hp) => (
              <RackSlot key={hp} hp={hp} u={1}><ModuleFrame label={`${hp}hp`} u={1} /></RackSlot>
            ))}
          </div>
        </RackRow>
      </RackCase>
    </div>
  )
}

export default function RackSlotPreview() {
  return (
    <div className="overflow-x-auto">
      <RackCase hp={40}>
        <RackRow height="1u">
          <div style={{ display: 'flex', width: '100%', height: '100%', gap: 2, alignItems: 'flex-start' }}>
            <RackSlot hp={4} u={1}><ModuleFrame label="4hp" u={1} /></RackSlot>
          </div>
        </RackRow>
      </RackCase>
    </div>
  )
}

export function examples() {
  return <Row hps={[8, 12]} />
}
