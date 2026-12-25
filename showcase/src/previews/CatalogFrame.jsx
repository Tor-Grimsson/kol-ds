import { SectionText } from '@kolkrabbi/kol-component'
import { CatalogFrame } from '@kolkrabbi/kol-shell'

export const frame = 720

export const stage = 'full'

export default function CatalogFramePreview() {
  return <div className="h-dvh w-full"><CatalogFrame sidebar={<div className="w-60 shrink-0" />}><SectionText pageHeader headline="Drafts" /></CatalogFrame></div>
}
