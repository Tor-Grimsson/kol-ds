import { MobileThumbnail } from '@kolkrabbi/kol-component'

export default function MobileThumbnailPreview() {
  return <MobileThumbnail glyph="desktop" />
}

export function examples() {
  return <div className="flex flex-wrap items-start gap-3"><MobileThumbnail folder /><MobileThumbnail glyph="desktop" src="/samples/photos/tt-01.jpg" wide /></div>
}
