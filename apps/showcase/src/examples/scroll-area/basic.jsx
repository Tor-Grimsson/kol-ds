import { ScrollArea } from '@kolkrabbi/kol-component'

export const height = 384

const VERSIONS = Array.from({ length: 40 }, (_, i) => `Version ${40 - i}`)

export default function ScrollAreaBasic() {
  return (
    <ScrollArea className="h-72 w-48 rounded-[var(--kol-radius-12)] bg-ui-field kol-ui-body">
      <div className="p-4">
        <p className="m-0 mb-2 font-medium text-emphasis">History</p>
        {VERSIONS.map((v) => <p key={v} className="m-0 py-1.5 text-body">{v}</p>)}
      </div>
    </ScrollArea>
  )
}
