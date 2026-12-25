import { ResizableGroup, ResizablePanel, ResizableHandle } from '@kolkrabbi/kol-component'

export const title = 'With a grip'
export const text = '`withHandle` draws a grip on the line.'

export default function Example() {
  return (
    <ResizableGroup direction="horizontal" className="h-56 w-full max-w-md overflow-hidden rounded-[var(--kol-radius-12)] border border-fg-08 kol-ui-body">
      <ResizablePanel defaultSize={25}><div className="flex h-full items-center justify-center text-emphasis">Sidebar</div></ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={75}><div className="flex h-full items-center justify-center text-emphasis">Content</div></ResizablePanel>
    </ResizableGroup>
  )
}
