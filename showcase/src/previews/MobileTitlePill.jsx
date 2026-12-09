import { MobileTitlePill } from '@kolkrabbi/kol-component'

/* kol-fxr's open file's name over its page (plan-2026-12-08-ds-owns-the-ui 3.2) */
export default function MobileTitlePillPreview() {
  return <div className="flex gap-3"><MobileTitlePill name="Untitled" page="Page 1" onClick={() => {}} /><MobileTitlePill name="A much longer name for a file" page="Cover" onClick={() => {}} /></div>
}
