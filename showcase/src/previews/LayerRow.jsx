import { useEffect, useRef, useState } from 'react'
import { LayerRow } from '@kolkrabbi/kol-component'

export const stage = 'sm'

const star = (
  <svg width={16} height={16} viewBox="0 0 16 16" className="shrink-0 overflow-visible">
    <path d="M8 2 9.8 6 14 6.4 10.8 9.2 11.8 13.6 8 11.3 4.2 13.6 5.2 9.2 2 6.4 6.2 6Z" fill="none" stroke="currentColor" strokeWidth={1} strokeLinejoin="round" />
  </svg>
)

export const showAll = 'replace'

export default function LayerRowPreview() {
  const [visible, setVisible] = useState(true)
  const [open, setOpen] = useState(true)
  return (
    <div className="flex w-[268px] flex-col gap-2 px-2">
      <LayerRow icon="folder" name="Orbit group" depth={0} selected expanded={open} onToggle={() => setOpen((o) => !o)}
        visible={visible} onToggleVisible={() => setVisible((v) => !v)} locked={false} onToggleLock={() => {}} />
    </div>
  )
}

export function examples() {
  const [layers, setLayers] = useState([
    { id: 'group', name: 'Orbit group', icon: 'folder', visible: true, locked: false, depth: 0, parent: true },
    { id: 'orbit', name: 'Orbit field', icon: 'circles-three', visible: true, locked: false, depth: 1, child: true },
    { id: 'star', name: '', placeholder: 'Shape', glyph: star, visible: true, locked: false, depth: 1, child: true },
    { id: 'glow', name: 'Soft glow', icon: 'drop-circle', visible: false, locked: false, depth: 0 },
    { id: 'bg', name: 'Background', icon: 'layers', visible: true, locked: true, depth: 0 },
  ])
  const [sel, setSel] = useState(['group'])
  const [open, setOpen] = useState(true)
  const [hover, setHover] = useState(null)
  const flip = (id, k) => setLayers((ls) => ls.map((l) => (l.id === id ? { ...l, [k]: !l[k] } : l)))
  const rename = (id, name) => setLayers((ls) => ls.map((l) => (l.id === id ? { ...l, name } : l)))
  const select = (id) => (e) => setSel((s) => (e.shiftKey || e.metaKey ? (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]) : [id]))
  const list = useRef(null)
  useEffect(() => { list.current?.querySelector('[data-layer="star"] button')?.dispatchEvent(new MouseEvent('dblclick', { bubbles: true })) }, [])
  const head = layers.find((l) => l.id === sel[0]) ?? layers[0]
  return (
    <div className="flex w-[268px] flex-col gap-3">
      <LayerRow variant="head" icon={head.icon} name={head.name || head.placeholder} visible={head.visible} onToggleVisible={() => flip(head.id, 'visible')} />
      <div ref={list} className="flex flex-col gap-2 px-2">
        {layers.filter((l) => open || !l.child).map((l) => (
          <LayerRow key={l.id} data-layer={l.id} icon={l.icon} glyph={l.glyph} name={l.name} placeholder={l.placeholder} depth={l.depth}
            selected={sel.includes(l.id)} onClick={select(l.id)}
            expanded={l.parent ? open : undefined} onToggle={l.parent ? () => setOpen((o) => !o) : undefined}
            tinted={l.child && sel.includes('group')}
            drop={l.id === 'glow' ? 'above' : undefined}
            hovered={hover === l.id} onHover={(on) => setHover(on ? l.id : null)}
            onRename={(name) => rename(l.id, name)}
            visible={l.visible} onToggleVisible={() => flip(l.id, 'visible')} locked={l.locked} onToggleLock={() => flip(l.id, 'locked')} />
        ))}
      </div>
    </div>
  )
}
