import { ScrollArea } from '@kolkrabbi/kol-component'

export const title = 'Sideways'
export const text = 'Pass `horizontal` for a row that scrolls to the side.'

export default function ScrollAreaSideways() {
  return (
    <ScrollArea horizontal className="w-full max-w-md">
      <div className="flex w-max gap-3 pb-2">
        {Array.from({ length: 10 }, (_, i) => (
          <div key={i} className="flex size-28 shrink-0 items-center justify-center rounded-[var(--kol-radius-12)] bg-ui-field kol-ui-body text-meta">{i + 1}</div>
        ))}
      </div>
    </ScrollArea>
  )
}
