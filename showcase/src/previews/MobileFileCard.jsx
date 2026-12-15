import { MobileFileCard } from '@kolkrabbi/kol-component'

export default function MobileFileCardPreview() {
  return <MobileFileCard glyph="desktop" name="Untitled" />
}

export function examples() {
  return <div className="flex gap-3"><MobileFileCard glyph="desktop" name="Poster, spring" sub="Drafts" /><MobileFileCard folder name="Posters" /></div>
}
