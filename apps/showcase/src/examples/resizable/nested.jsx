import { ResizableGroup, ResizablePanel, ResizableHandle } from '@kolkrabbi/kol-component'

export const title = 'Nested'
export const text = 'A group inside a panel splits it the other way.'

export default function Example() {
  return (
    <ResizableGroup direction="horizontal" className="h-56 w-full max-w-md overflow-hidden rounded-[var(--kol-radius-12)] border border-fg-08 kol-ui-body">
      <ResizablePanel defaultSize={50}><div className="flex h-full items-center justify-center text-emphasis">One</div></ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize={50}>
        <ResizableGroup direction="vertical">
          <ResizablePanel defaultSize={25}><div className="flex h-full items-center justify-center text-emphasis">Two</div></ResizablePanel>
          <ResizableHandle />
          <ResizablePanel defaultSize={75}><div className="flex h-full items-center justify-center text-emphasis">Three</div></ResizablePanel>
        </ResizableGroup>
      </ResizablePanel>
    </ResizableGroup>
  )
}
