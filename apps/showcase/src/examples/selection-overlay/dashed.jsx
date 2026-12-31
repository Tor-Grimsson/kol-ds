import { PathNodeOverlay, SelectionOverlay } from '@kolkrabbi/kol-component'

export const title = 'Dashed while drawing'
export const text = 'With `dashed` the box and the line out to the cursor are what will be made. Solid, the box picks what it covers.'
export const height = 320

const W = 480
const H = 240
const DRAWING = {
  nodes: [{ x: 280, y: 180, in: null, out: { x: 300, y: 110 } }, { x: 360, y: 120, in: { x: 330, y: 100 }, out: { x: 390, y: 140 } }],
  cursor: { x: 440, y: 60 },
}

export default function Example() {
  return (
    <div className="relative shrink-0 overflow-hidden rounded-(--kol-radius-8) bg-ui-field" style={{ width: W, height: H }}>
      <SelectionOverlay variant="area" box={{ x: 32, y: 40, w: 88, h: 140 }} />
      <SelectionOverlay variant="area" dashed box={{ x: 152, y: 40, w: 88, h: 140 }} />
      <PathNodeOverlay dashed drawing={DRAWING} viewW={W} viewH={H} />
    </div>
  )
}
