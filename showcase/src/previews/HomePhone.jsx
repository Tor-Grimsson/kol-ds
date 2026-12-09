import { HomePhone } from '@kolkrabbi/kol-shell'

/* a 428 by 926 phone: a transformed box holds what is fixed in it */
const Phone = ({ children }) => <div className="relative h-[926px] w-[428px] overflow-hidden bg-surface-primary [transform:translateZ(0)]" data-phone>{children}</div>
const FILES = [
  { id: 'a', name: 'Poster, spring', glyph: 'desktop', sub: 'Drafts', place: 'drafts', starred: true, modified: 3 },
  { id: 'b', name: 'Cover', glyph: 'desktop', sub: 'Posters', place: 'f1', modified: 2 },
]
const FOLDERS = [{ id: 'f1', name: 'Posters', starred: true }]
const VERBS = { rename() {}, duplicate() {}, star() {}, remove() {}, folders: () => FOLDERS, placeOf: (f) => f.place, move() {}, moveNew() {} }

/* kol-fxr's Recents on a phone (plan-2026-12-08-ds-owns-the-ui 3.2): the files, the Create button; a held row opens its verbs */
export default function HomePhonePreview() {
  return <Phone><HomePhone files={FILES} onOpen={() => {}} onAvatar={() => {}} verbs={VERBS} createRows={[[{ label: 'New motion', icon: 'globe', run() {} }], [{ label: 'New folder…', icon: 'folder', run() {} }]]} /></Phone>
}
