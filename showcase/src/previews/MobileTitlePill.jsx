import { MobileTitlePill } from '@kolkrabbi/kol-component'

export default function MobileTitlePillPreview() {
  return <div className="flex gap-3"><MobileTitlePill name="Untitled" page="Page 1" onClick={() => {}} /></div>
}

export function examples() {
  return <div className="flex gap-3"><MobileTitlePill name="A much longer name for a file" page="Cover" onClick={() => {}} /></div>
}
