import { useEffect, useRef, useState } from 'react'
import { ChassisEditor, Input, LabeledControl, LabeledControlSection, LeftRail, Menu, NavRow, RailSwitcher, Textarea, TimelineDock, ToolSplit } from '@kolkrabbi/kol-component'
import { EditorRightRail, RailTop, RightRailTop, ToolRail, Transport } from '@kolkrabbi/kol-shell'

export const height = 480
export const fill = true

const LENGTH = 8
const SPACES = [{ value: 'file', icon: 'file', label: 'File' }, { value: 'home', icon: 'home', label: 'Home' }]
const VERSIONS = ['Square', 'Upright', 'Wide']
const LAYERS = [{ id: 'title', icon: 'font', label: 'Title', keyframes: [0, 2] }, { id: 'picture', icon: 'image', label: 'Picture', keyframes: [1, 6] }, { id: 'ground', icon: 'frame', label: 'Ground', keyframes: [] }]
const TOOLS = [{ id: 'select', icon: 'pointer-node', label: 'Select', kbd: 'V' }, { id: 'hand', icon: 'hand', label: 'Hand', kbd: 'H' }, { id: 'text', icon: 'font', label: 'Text', kbd: 'T' }]

export default function Example({ dock = 'transport' }) {
  const mark = useRef(null)
  const [menu, setMenu] = useState(false)
  const [version, setVersion] = useState('Square')
  const [layer, setLayer] = useState('picture')
  const [hidden, setHidden] = useState(['title'])
  const [tool, setTool] = useState('select')
  const [timeline, setTimeline] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(1.5)
  const [values, setValues] = useState({ caption: 'The harbour at six in the morning, before the boats go out and the light turns hard.', opacity: '100', width: '1080', height: '1350' })
  useEffect(() => {
    if (!playing) return undefined
    const tick = setInterval(() => setTime((t) => (t + 0.05 < LENGTH ? t + 0.05 : 0)), 50)
    return () => clearInterval(tick)
  }, [playing])
  const set = (key) => (e) => setValues({ ...values, [key]: e.target.value })
  const shown = (id) => !hidden.includes(id)
  const flip = (id) => setHidden(shown(id) ? [...hidden, id] : hidden.filter((h) => h !== id))
  const openTimeline = { icon: 'keyframe', label: 'Timeline', lit: timeline, onClick: () => setTimeline(!timeline) }
  return (
    <div className="flex h-[478px] w-full min-w-6xl">
      <RailSwitcher ref={mark} markOpen={menu} onMark={() => setMenu(!menu)} value="file" items={SPACES}
        foot={[{ icon: 'settings-01', label: 'Settings', onClick: () => {} }]} />
      <Menu aria-label="Main menu" anchor={mark} open={menu} onClose={() => setMenu(false)} placement="right-start" onSelect={(row) => row.run()}
        groups={[[{ label: 'Home', icon: 'home', run: () => {} }], [{ label: 'Settings', icon: 'settings-01', run: () => {} }]]} />
      <div className="h-full min-w-0 flex-1">
        <ChassisEditor docked resizable
          left={(
            <LeftRail file="Harbour" place="Files"
              sections={[{ label: 'Versions', children: VERSIONS.map((v) => <NavRow key={v} size="xs" label={v} selected={v === version} onClick={() => setVersion(v)} />) }]}
              layers={LAYERS.map((l) => ({ ...l, depth: 0, selected: l.id === layer, onClick: () => setLayer(l.id), visible: shown(l.id), onToggleVisible: () => flip(l.id) }))} />
          )}
          right={(
            <RailTop.Provider value={<RightRailTop onPreview={() => setPlaying(true)} onExport={() => {}} />}>
              <EditorRightRail title={LAYERS.find((l) => l.id === layer).label}>
                <LabeledControlSection variant="editor" label="Text">
                  <LabeledControl label="Caption"><Textarea axis="y" rows={4} value={values.caption} onChange={set('caption')} /></LabeledControl>
                </LabeledControlSection>
                <LabeledControlSection variant="editor" label="Picture">
                  <LabeledControl horizontal label="Opacity"><Input width="100%" unit="%" value={values.opacity} onChange={set('opacity')} /></LabeledControl>
                </LabeledControlSection>
                <LabeledControlSection variant="editor" label="Frame">
                  <LabeledControl horizontal label="Width"><Input width="100%" unit="px" value={values.width} onChange={set('width')} /></LabeledControl>
                  <LabeledControl horizontal label="Height"><Input width="100%" unit="px" value={values.height} onChange={set('height')} /></LabeledControl>
                </LabeledControlSection>
              </EditorRightRail>
            </RailTop.Provider>
          )}
          toolbar={dock === 'tools'
            ? <ToolRail tools={[...TOOLS, { divider: true }, { id: 'timeline', ...openTimeline }]} value={tool} onChange={setTool} />
            : <Transport playing={playing} onPlay={setPlaying} time={time} onTime={setTime} length={LENGTH} end={<ToolSplit {...openTimeline} />} />}
          canvasFooter={timeline && (
            <TimelineDock layers title="Harbour" count={LAYERS.length} time={time} duration={LENGTH} playing={playing}
              tracks={LAYERS.map((l) => ({ id: l.id, name: l.label, icon: l.icon, keyframes: l.keyframes, visible: shown(l.id), locked: false, selected: l.id === layer }))}
              onSeek={setTime} onPlay={setPlaying} onSelect={(t) => setLayer(t.id)} onToggleVisible={(t) => flip(t.id)} onClose={() => setTimeline(false)} />
          )}>
          <div className="flex h-full items-center justify-center p-8 pb-(--kol-canvas-dock)">
            {shown('picture') && <img src="/samples/photos/tt-01.jpg" alt="Harbour" className="max-h-full object-contain" style={{ opacity: values.opacity / 100 }} />}
          </div>
        </ChassisEditor>
      </div>
    </div>
  )
}
