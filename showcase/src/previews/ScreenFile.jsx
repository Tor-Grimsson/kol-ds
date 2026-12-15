import { useState } from 'react'
import { ScreenFile } from '@kolkrabbi/kol-shell'

const Phone = ({ children }) => <div className="relative h-[926px] w-[428px] overflow-hidden bg-surface-primary [transform:translateZ(0)]" data-phone>{children}</div>

export default function ScreenFilePreview() {
  const [pageId, setPageId] = useState('p1')
  const pages = [{ id: 'p1', name: 'Page 1' }, { id: 'p2', name: 'Cover' }]
  return (
    <Phone>
      <ScreenFile canvas={<img alt="" src="/samples/photos/tt-01.jpg" className="absolute inset-x-4 top-1/3 w-[396px]" />} name="Untitled" page={pages.find((p) => p.id === pageId).name}
        pages={pages} pageId={pageId} onPage={setPageId} onBack={() => {}} onDevice={() => {}}
        more={[[{ label: 'Copy link', icon: 'link', run() {} }, { label: 'Share link', icon: 'share', run() {} }], [{ label: 'View prototypes', icon: 'play', run() {} }]]} />
    </Phone>
  )
}
