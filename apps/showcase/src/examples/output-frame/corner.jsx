import { FpsChip } from '@kolkrabbi/kol-component'
import { OutputFrame } from '@kolkrabbi/kol-shell'

export const title = 'Corner'

export default function Example() {
  return (
    <div className="relative h-72 w-full overflow-hidden rounded-(--kol-radius-8) bg-ui-field">
      <OutputFrame label="Output" corner="bottom-left" />
      <FpsChip show />
    </div>
  )
}
