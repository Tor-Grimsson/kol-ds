import { Collapsible } from '@kolkrabbi/kol-component'

export const title = 'Open at first'
export const text = 'Pass `defaultOpen`, or keep the state yourself with `open` and `onToggle`.'

export default function CollapsibleOpen() {
  return (
    <Collapsible className="w-80" label="What changed" defaultOpen>
      <p className="m-0 text-body">The grid snaps to whole pixels, and guides keep their colour when you copy a frame.</p>
    </Collapsible>
  )
}
