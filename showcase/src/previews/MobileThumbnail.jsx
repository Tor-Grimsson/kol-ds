import { MobileThumbnail } from '@kolkrabbi/kol-component'

/* kol-fxr's file cover (plan-2026-12-08-ds-owns-the-ui 3.2): a file with its kind's badge, a folder, the card's wide one */
export default function MobileThumbnailPreview() {
  return <div className="flex flex-wrap items-start gap-3"><MobileThumbnail glyph="desktop" /><MobileThumbnail folder /><MobileThumbnail glyph="desktop" src="/samples/photos/tt-01.jpg" wide /></div>
}
