import { useState } from 'react'
import { KineticPanel, PopoverSolid, TabsRow } from '@kolkrabbi/kol-component'

/* A kinetic type layer's controls (kol-fxr's Labs composer, plan-2026-12-09-fxr-forks-home 3.11) at the rail's width:
   the comp, its presets and knobs live here, as a host would hold them */
const TREE = [{ label: 'Kinetic', subs: ['Radial', 'Scenes'] }]
const LIST = [{ id: 'sunburst', label: 'Sunburst', sub: 'Radial' }, { id: 'ring-and-word', label: 'Ring', sub: 'Scenes' }]
const TABS = [{ value: 'generate', label: 'Generate' }, { value: 'style', label: 'Style' }, { value: 'anim', label: 'Animation' }]
const THEMES = [{ value: 'kol', label: 'KOL' }, { value: 'paper', label: 'Paper' }]

export default function KineticPanelPreview() {
  const [tab, setTab] = useState('generate')
  const [preset, setPreset] = useState(LIST[1])
  const [elements, setElements] = useState([{ id: 'a', text: 'KOLKRABBI REYKJAVIK' }, { id: 'b', text: 'KOL' }])
  const [selected, setSelected] = useState(0)
  const [marked, setMarked] = useState([])
  const [theme, setTheme] = useState({ value: 'kol', invert: false })
  const [fill, setFill] = useState('#9EC1FF')
  const [v, setV] = useState({ font: 'malromur', fontSize: 56, wght: 500, motion: 'orbit', cycles: 1 })
  const [motions, setMotions] = useState(0)
  const [motion, setMotion] = useState(0)
  const [ot, setOt] = useState({})
  const knob = (key, label, section, extra) => ({ key, label, section, value: v[key], onChange: (x) => setV((s) => ({ ...s, [key]: x })), ...extra })
  const knobs = tab === 'style'
    ? [knob('font', 'Font', null, { type: 'select', options: [{ value: 'malromur', label: 'Malromur' }, { value: 'rot', label: 'Rot' }] }),
      knob('fontSize', 'Font size', null, { type: 'range', min: 8, max: 400, step: 1 }),
      knob('wght', 'Weight', 'Axes', { type: 'range', min: 100, max: 900, step: 1 }),
      { key: 'arrangement', label: 'Arrangement', section: 'Arrangement', type: 'select', value: 'circle', options: [{ value: 'circle', label: 'Circle' }], onChange: () => {} }]
    : [knob('motion', 'Motion', null, { type: 'select', options: [{ value: 'none', label: 'None' }, { value: 'orbit', label: 'Orbit' }] }),
      knob('cycles', 'Cycles', null, { type: 'range', min: 1, max: 8, step: 1 })]
  return (
    <div className="flex w-60 flex-col gap-2">
      <TabsRow variant="kolbox" tabs={TABS} value={tab} onChange={setTab} />
      <KineticPanel tab={tab} picker={PopoverSolid}
        presets={{ tree: TREE, list: LIST, current: preset, onPick: (p) => p && setPreset(p) }}
        elements={elements} selected={selected} marked={marked} onSelect={setSelected}
        onMark={(id) => setMarked((m) => (m.includes(id) ? m.filter((x) => x !== id) : [...m, id]))}
        onGroup={() => setMarked([])} onUngroup={() => setMarked([])}
        onAdd={() => { setElements((e) => [...e, { id: String(Date.now()), text: 'Text' }]); setSelected(elements.length) }}
        onDuplicate={(i) => setElements((e) => [...e.slice(0, i + 1), { ...e[i], id: String(Date.now()) }, ...e.slice(i + 1)])}
        onRemove={(i) => { setElements((e) => e.filter((_, j) => j !== i)); setSelected(Math.max(0, i - 1)) }}
        onMove={() => {}} onEditOnCanvas={() => {}}
        onText={(text) => setElements((e) => e.map((x, j) => (j === selected ? { ...x, text } : x)))}
        theme={{ options: THEMES, ...theme, onChange: (value, invert) => setTheme({ value, invert }) }}
        textColor={{ value: fill, onChange: setFill }}
        seed={{ value: 0, onCommit: () => {} }}
        motion={{ count: motions, selected: motion, onSelect: setMotion, onAdd: () => { setMotions((n) => n + 1); setMotion(motions + 1) }, onRemove: () => { setMotions((n) => n - 1); setMotion(motion - 1) } }}
        knobs={knobs}
        openType={{ features: [{ tag: 'liga', label: 'Ligatures' }, { tag: 'smcp', label: 'Small caps' }], value: ot, onToggle: (tag, on) => setOt((s) => ({ ...s, [tag]: on })) }}
      />
    </div>
  )
}
