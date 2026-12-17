import { useState } from 'react'
import { Collapsible, FieldPair, Input } from '@kolkrabbi/kol-component'

export const title = 'Corners'
export const text = 'A setting that opens: one field for every corner, or a field for each of the four.'

const CORNERS = [['tl', 'corner-top-left', 'Top left'], ['tr', 'corner-top-right', 'Top right'], ['bl', 'corner-bottom-left', 'Bottom left'], ['br', 'corner-bottom-right', 'Bottom right']]

export default function CollapsibleCorners() {
  const [open, setOpen] = useState(false)
  const [all, setAll] = useState('8')
  const [each, setEach] = useState({ tl: '8', tr: '8', bl: '8', br: '8' })
  const field = ([k, icon, label]) => ({ iconLeft: icon, value: each[k], onCommit: (v) => setEach({ ...each, [k]: v }), 'aria-label': label })
  return (
    <Collapsible
      className="w-72"
      label="Corner radius"
      open={open}
      onToggle={setOpen}
      summary={!open && <Input size="md" width="100%" iconLeft="corner-radius" aria-label="Corner radius" value={all} onCommit={(v) => { setAll(v); setEach({ tl: v, tr: v, bl: v, br: v }) }} />}
    >
      <div className="flex flex-col gap-2">
        <FieldPair size="md" fields={[field(CORNERS[0]), field(CORNERS[1])]} />
        <FieldPair size="md" fields={[field(CORNERS[2]), field(CORNERS[3])]} />
      </div>
    </Collapsible>
  )
}
