import { useState } from 'react'
import { TabsRow } from '@kolkrabbi/kol-component'
import { RackCase, RackRow, RackSlot, ModuleFrame, JackSocket, TOTAL_HP, HP_PX } from '@kolkrabbi/kol-hardware'
import { MODULE_FACES } from '../demo-data/module-faces.js'

export const stage = 'full'

/* The jack every face is handed: KOL's JackSocket drawn unwired, no cable and no signal (the app hands its patching jack). */
function StubJack({ type = 'out', size = 'md', label, labelSize = 'xxs', bg }) {
  return <JackSocket type={type} size={size} label={label} labelSize={labelSize} bg={bg} title={label} />
}

const GAP = 2
const TABS = Object.keys(MODULE_FACES).map((id) => ({ id, label: id[0].toUpperCase() + id.slice(1) }))

/* a group's faces in rows of one height, in the group's order, a new row when the next face would pass the case's width */
function rowsOf(faces) {
  const rows = []
  for (const u of [...new Set(faces.map((f) => f.u))]) {
    let row = null
    for (const f of faces.filter((x) => x.u === u)) {
      const width = row && (row.hp + f.hp) * HP_PX + GAP * row.faces.length
      if (!row || width > TOTAL_HP * HP_PX) rows.push(row = { u, hp: 0, faces: [] })
      row.hp += f.hp
      row.faces.push(f)
    }
  }
  return rows
}

/* kol-hardware's module faces, one tab per group of kol-fxr's module picker, each group a rack: every face in its frame at
   its HP and U (fxr's registry), a stub jack handed in */
export default function ModulesPreview() {
  const [tab, setTab] = useState(TABS[0].id)
  return (
    <div className="flex flex-col gap-4">
      <TabsRow tabs={TABS} value={tab} onChange={setTab} />
      <div className="overflow-x-auto">
        <RackCase>
          {rowsOf(MODULE_FACES[tab]).map((row, i) => (
            <RackRow key={i} height={`${row.u}u`}>
              <div className="flex h-full w-full items-start gap-0.5">
                {row.faces.map(({ Face, label, hp, u, props }) => (
                  <RackSlot key={label} hp={hp} u={u}>
                    <ModuleFrame label={label} enabled u={u}>
                      <Face {...props} jack={StubJack} jackComponent={StubJack} />
                    </ModuleFrame>
                  </RackSlot>
                ))}
              </div>
            </RackRow>
          ))}
        </RackCase>
      </div>
    </div>
  )
}
