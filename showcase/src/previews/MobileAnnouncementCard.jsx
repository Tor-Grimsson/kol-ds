import { MobileAnnouncementCard } from '@kolkrabbi/kol-component'

/* kol-fxr's what's-new card (plan-2026-12-08-ds-owns-the-ui 3.2), and the carousel's compact one */
export default function MobileAnnouncementCardPreview() {
  return (
    <div className="flex flex-wrap items-start gap-6">
      <MobileAnnouncementCard title="Review, share, and export on the go" line="What's new: mobile-optimized frame previews, frame exports, and more." action="Got it" onAction={() => {}} />
      <MobileAnnouncementCard compact picture="/samples/photos/tt-02.jpg" title="Labs" />
    </div>
  )
}
