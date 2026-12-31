import { Output } from '@kolkrabbi/kol-component'

export const title = 'Resize'
export const text = 'Top left by its edges and corners, top right by its grip, bottom left by both.'
export const height = 480
export const fill = true

export default function Example() {
  return (
    <div className="relative h-120 w-full overflow-hidden bg-ui-field">
      <Output floating={{ corner: 'top-left', resize: 'edges' }} label="Go to Output, edges" onClick={() => {}} ground="black" />
      <Output floating={{ corner: 'top-right', resize: 'grip' }} label="Go to Output, grip" onClick={() => {}} ground="black" />
      <Output floating={{ corner: 'bottom-left', resize: 'both' }} label="Go to Output, both" onClick={() => {}} ground="black" />
    </div>
  )
}
