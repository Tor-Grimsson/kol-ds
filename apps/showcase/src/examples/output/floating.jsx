import { Output } from '@kolkrabbi/kol-component'

export const title = 'Floating'
export const text = 'It stands in a corner of its parent. Drag it to move it, or drag an edge to resize it; neither calls `onClick`.'

export default function Example() {
  return (
    <div className="relative h-80 w-full rounded-(--kol-radius-8) bg-surface-secondary">
      <Output floating label="Go to Output" src="/samples/photos/tt-05.jpg" fit="cover" aspect="16 / 9" onClick={() => {}} />
    </div>
  )
}
