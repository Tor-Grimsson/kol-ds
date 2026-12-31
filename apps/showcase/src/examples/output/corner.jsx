import { FpsChip, Output } from '@kolkrabbi/kol-component'

export const title = 'Corner'

export default function Example() {
  return (
    <div className="relative h-72 w-full overflow-hidden rounded-(--kol-radius-8) bg-ui-field">
      <Output floating={{ corner: 'bottom-left' }} label="Go to Output" onClick={() => {}} ground="black" />
      <FpsChip show />
    </div>
  )
}
