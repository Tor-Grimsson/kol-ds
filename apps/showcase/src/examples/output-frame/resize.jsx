import { OutputFrame } from '@kolkrabbi/kol-shell'

export const title = 'Resize'
export const text = 'Top left by its edges and corners, top right by its grip, bottom left by both.'
export const height = 480
export const fill = true

export default function Example() {
  return (
    <div className="relative h-120 w-full overflow-hidden bg-ui-field">
      <OutputFrame label="Output, edges" corner="top-left" resize="edges" />
      <OutputFrame label="Output, grip" corner="top-right" resize="grip" />
      <OutputFrame label="Output, both" corner="bottom-left" resize="both" />
    </div>
  )
}
