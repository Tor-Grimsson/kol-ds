import { A4Canvas, A4Page } from '@kolkrabbi/kol-component'

export const title = 'Pages'
export const text = 'Two sheets on the canvas. Drag to move them, pinch to zoom.'
export const height = 480

export default function Example() {
  return (
    <div className="h-96 w-full overflow-hidden rounded-(--kol-radius-8)">
      <A4Canvas>
        {['First', 'Second'].map((name, i) => (
          <A4Page key={name} label={`Page ${i + 1} of 2`} data-theme="light">
            <h2 className="kol-sans-heading-03 text-emphasis">{name} page</h2>
            <p className="kol-sans-body-02 text-body">Drag the page to move it.</p>
          </A4Page>
        ))}
      </A4Canvas>
    </div>
  )
}
