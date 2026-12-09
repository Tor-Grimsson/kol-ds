import { ScreenSearch } from '@kolkrabbi/kol-shell'

/* a 428 by 926 phone: a transformed box holds what is fixed in it */
const Phone = ({ children }) => <div className="relative h-[926px] w-[428px] overflow-hidden bg-surface-primary [transform:translateZ(0)]" data-phone>{children}</div>
const FILES = [
  { id: 'a', name: 'Poster, spring', glyph: 'desktop', sub: 'Drafts', place: 'drafts', starred: true, modified: 3 },
  { id: 'b', name: 'Cover', glyph: 'desktop', sub: 'Posters', place: 'f1', modified: 2 },
]
const FOLDERS = [{ id: 'f1', name: 'Posters', starred: true }]

/* kol-fxr's Search tab (plan-2026-12-08-ds-owns-the-ui 3.2): Drafts, Starred, Your folders; typing lists the hits */
export default function ScreenSearchPreview() {
  return <Phone><ScreenSearch files={FILES} folders={FOLDERS} starredIds={['f1', 'a']} onOpen={() => {}} /></Phone>
}
