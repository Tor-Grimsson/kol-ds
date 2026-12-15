import { FooterStrip } from '@kolkrabbi/kol-shell'

export const stage = 'full'

export default function FooterStripPreview() {
  return <FooterStrip start="5 open tasks" end={['Briefs', 'Todos', 'Other']} />
}
