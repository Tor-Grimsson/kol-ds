import { ScrollArea } from '@kolkrabbi/kol-component'

export const title = 'Without the fade'
export const text = 'Pass `fade={false}` where the edges must stay sharp.'

export default function ScrollAreaNoFade() {
  return (
    <ScrollArea fade={false} className="h-40 w-64 rounded-[var(--kol-radius-12)] bg-ui-field kol-ui-body">
      <p className="m-0 p-4 text-body">{'A long note that goes on for a while, so the box has something to scroll. '.repeat(8)}</p>
    </ScrollArea>
  )
}
