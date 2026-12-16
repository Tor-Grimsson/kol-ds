import { FileTable } from '@kolkrabbi/kol-component'

export const frame = 320

export const stage = 'full'

export const variants = ['default']

export default function FileTablePreview() {
  return <div className="flex h-dvh w-full flex-col"><FileTable sort="modified" rows={[{ id: 'a', name: 'Composition 01', modified: Date.now() - 36e5, created: Date.now() - 864e5 }, { id: 'b', name: 'Poster', modified: Date.now() - 2 * 864e5, created: Date.now() - 9 * 864e5 }]} onOpen={() => {}} /></div>
}
