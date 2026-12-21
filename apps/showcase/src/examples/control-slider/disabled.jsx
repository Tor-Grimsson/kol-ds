import { ControlSlider } from '@kolkrabbi/kol-component'

export const title = 'Disabled'

export default function Example() {
  return (
    <div className="flex w-72 flex-col gap-4">
      <ControlSlider aria-label="Opacity" disabled value={40} />
      <ControlSlider knobs={2} aria-label="Price" disabled value={[25, 75]} />
    </div>
  )
}
