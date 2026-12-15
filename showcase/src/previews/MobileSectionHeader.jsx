import { MobileSectionHeader } from '@kolkrabbi/kol-component'

export default function MobileSectionHeaderPreview() {
  return <MobileSectionHeader onClick={() => {}}>Drafts</MobileSectionHeader>
}

export function examples() {
  return <MobileSectionHeader large>Your plans</MobileSectionHeader>
}
