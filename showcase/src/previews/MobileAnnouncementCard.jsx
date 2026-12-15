import { MobileAnnouncementCard } from '@kolkrabbi/kol-component'

export default function MobileAnnouncementCardPreview() {
  return (
    <div className="flex flex-wrap items-start gap-6">
      <MobileAnnouncementCard title="Review, share, and export on the go" line="What's new: mobile-optimized frame previews, frame exports, and more." action="Got it" onAction={() => {}} />
    </div>
  )
}

export function examples() {
  return (
    <div className="flex flex-wrap items-start gap-6">
      <MobileAnnouncementCard compact picture="/samples/photos/tt-02.jpg" title="Labs" />
    </div>
  )
}
