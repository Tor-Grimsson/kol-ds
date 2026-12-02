import { FileTable } from '@kolkrabbi/kol-component'

export const stage = 'full'

/* kolbox's FileList (Table's `variant="kolbox"` file list until plan-2026-11-29-one-set-fold W5): the head and one row per file */
export const variants = ['default']

export default function FileTablePreview() {
  return <div className="flex h-[240px] w-full flex-col"><FileTable sort="modified" rows={[{ id: 'a', name: 'Composition 01', modified: Date.now() - 36e5, created: Date.now() - 864e5 }, { id: 'b', name: 'Poster', modified: Date.now() - 2 * 864e5, created: Date.now() - 9 * 864e5 }]} onOpen={() => {}} /></div>
}
