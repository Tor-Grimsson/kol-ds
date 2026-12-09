import { MobileFileCard } from '@kolkrabbi/kol-component'

/* kol-fxr's file cards (plan-2026-12-08-ds-owns-the-ui 3.2): with and without the folder line, and a folder */
export default function MobileFileCardPreview() {
  return <div className="flex gap-3"><MobileFileCard glyph="desktop" name="Untitled" /><MobileFileCard glyph="desktop" name="Poster, spring" sub="Drafts" /><MobileFileCard folder name="Posters" /></div>
}
