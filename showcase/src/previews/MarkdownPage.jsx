import { MarkdownPage } from '@kolkrabbi/kol-framework'
import { TABS, docSource, assetUrl } from 'layouts-fixture/atlas'

export const frame = 720

export const stage = 'full'

const PROJECT = TABS.find((t) => t.id === 'project')

export default function MarkdownPagePreview() {
  return (
    <div className="w-full overflow-auto" style={{ maxHeight: 720 }}>
      <MarkdownPage source={docSource(PROJECT.file)} numbered linkNotes toc={false} assetUrl={(name) => assetUrl(PROJECT.file, name)} />
    </div>
  )
}
