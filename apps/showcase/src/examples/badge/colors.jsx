import { Badge } from '@kolkrabbi/kol-component'

export const title = 'Colors'
export const text = 'Set `color` to one of the palette\'s colors, to tell kinds apart. The fill is a tint of the color and the text is the color. A Tag takes the same `color`.'

const KINDS = [['blue', 'Photo'], ['green', 'Audio'], ['yellow', 'Draft'], ['orange', 'Print'], ['red', 'Video'], ['purple', 'Type'], ['teal', 'Data']]

export default function BadgeColors() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {KINDS.map(([color, label]) => <Badge key={color} color={color}>{label}</Badge>)}
    </div>
  )
}
