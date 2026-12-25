import { ResizableGroup, ResizablePanel, ResizableHandle } from '@kolkrabbi/kol-component'

export default function Example() {
  return (
    <ResizableGroup direction="horizontal" className="h-56 w-full max-w-md overflow-hidden rounded-[var(--kol-radius-12)] border border-fg-08 kol-ui-body">
      <ResizablePanel defaultSize={35} minSize={20}><div className="flex h-full items-center justify-center text-emphasis">Layers</div></ResizablePanel>
      <ResizableHandle />
      <ResizablePanel minSize={30}><div className="flex h-full items-center justify-center text-emphasis">Canvas</div></ResizablePanel>
    </ResizableGroup>
  )
}
