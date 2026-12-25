import { ResizableGroup, ResizablePanel, ResizableHandle } from '@kolkrabbi/kol-component'

export const title = 'Vertical'
export const text = 'With `direction="vertical"` the panels stack and the line drags up and down.'

export default function Example() {
  return (
    <ResizableGroup direction="vertical" className="h-56 w-full max-w-md overflow-hidden rounded-[var(--kol-radius-12)] border border-fg-08 kol-ui-body">
      <ResizablePanel defaultSize={30}><div className="flex h-full items-center justify-center text-emphasis">Header</div></ResizablePanel>
      <ResizableHandle />
      <ResizablePanel><div className="flex h-full items-center justify-center text-emphasis">Content</div></ResizablePanel>
    </ResizableGroup>
  )
}
