import { MobileSectionHeader } from '@kolkrabbi/kol-component'

/* kol-fxr's group title (plan-2026-12-08-ds-owns-the-ui 3.2): one that opens its group, and Settings' large one */
export default function MobileSectionHeaderPreview() {
  return <div className="flex flex-col gap-4"><MobileSectionHeader onClick={() => {}}>Drafts</MobileSectionHeader><MobileSectionHeader large>Your plans</MobileSectionHeader></div>
}
