import { useState } from 'react'
import { CatalogHome } from '@kolkrabbi/kol-shell'
import { HomeRail } from '@kolkrabbi/kol-component'

/* An app's Home, the file browser (kol-fxr's Home, plan-2026-12-09-fxr-forks-home 3.13): press, shift, cmd and the band
   select; every word and file is the host's */
const FILES = ['Poster draft', 'Flow study', 'Type specimen', 'Pattern tile', 'Morph study', 'Launch card'].map((name, i) => ({
  id: String(i), name, modified: Date.parse('2026-12-09') - i * 864e5, size: `${(4 + i * 3.1).toFixed(1)} KB`,
}))
export default function CatalogHomePreview() {
  const [selected, setSelected] = useState(() => new Set())
  return (
    <div className="flex h-[640px] flex-col overflow-hidden">
      <CatalogHome
        sidebar={<HomeRail items={[{ id: 'recents', icon: 'clock', label: 'Recents', selected: true }, { id: 'trash', icon: 'trash', label: 'Trash' }]} />}
        listTop view="grid" cards={FILES} selected={selected} onSelect={setSelected} scope="recents" />
    </div>
  )
}
