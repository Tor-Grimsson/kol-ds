import { StudioDetail } from '@kolkrabbi/kol-shell'
import { VOYAGER } from 'layouts-fixture'

export const frame = 740

export const stage = 'full'

export default function StudioDetailPreview() {
  return (
    <StudioDetail
      back={{ onClick: () => {} }}
      title="Field kit"
      subtitle="3 modules, 4 connections"
      description="The patch a Voyager team runs on the boat: a clock, an LFO and a scope."
      sections={[{ label: 'Specifications', rows: [{ label: 'Modules: 3' }, { label: 'Connections: 4' }] }, { label: 'Tags', text: 'field, clock' }]}
      preview={{ src: VOYAGER.assets.MOOD[1]?.url, alt: 'Field kit' }}
      actions={[{ label: 'Load', onClick: () => {} }]}
    />
  )
}
