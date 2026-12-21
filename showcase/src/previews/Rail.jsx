import { useState } from 'react'
import { Button, Dropdown, IconFrame, LabeledControl, LabeledControlSection, Rail, RailActions, RailFoot, RailHeader, RailHint, RailTabs, TabsRow, TreeRow } from '@kolkrabbi/kol-component'

export const frame = 400

export const stage = 'md'
const LINKS = ['Overview', 'Fleet', 'Journal', 'Contact']

export const variants = ['default', 'docked']

export default function RailPreview({ variant = 'default' }) {
  if (variant === 'docked') return (
    <div className="flex h-[320px] w-full justify-center gap-6">
      <Rail mode="docked" side="left" aria-label="Rail" header={<RailHeader docked title="Pages" />}>
        <LabeledControlSection variant="rail" label="Layers"><TreeRow list label="Page 1" active /><TreeRow list label="Page 2" /></LabeledControlSection>
        <LabeledControlSection variant="rail" label="Styles" />
      </Rail>
    </div>
  )
  const [open, setOpen] = useState(false)
  const [side, setSide] = useState('left')
  const sides = ['left', 'right', 'top', 'bottom'].map((s) => <Button key={s} onClick={() => { setSide(s); setOpen(true) }}>Over · {s}</Button>)
  return (
    <div className="flex w-full flex-col gap-6">
      <div className="flex flex-wrap items-center gap-3">
        {sides}
      </div>
      <Rail open={open} onClose={() => setOpen(false)} side={side} width={320} height={260} header={<span className="kol-helper-12 text-fg-48">NAVIGATION</span>}>
        <nav className="flex flex-col gap-1">
          {LINKS.map((label) => <a key={label} href="#" onClick={(e) => e.preventDefault()} className="kol-mono-14 rounded px-2 py-2 text-fg-64 no-underline transition-colors hover:bg-fg-04 hover:text-emphasis">{label}</a>)}
        </nav>
      </Rail>
    </div>
  )
}

export function examples({ variant = 'default' }) {
  if (variant === 'docked') return (
    <div className="flex h-[320px] w-full justify-center gap-6">
      <Rail mode="docked" side="left" aria-label="Collapsed rail" collapsed />
    </div>
  )
  const [docked, setDocked] = useState(true)
  const [grab, setGrab] = useState(false)
  return (
    <div className="flex w-full flex-col gap-6">
      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={() => setGrab(true)}>Over · bottom · grabber</Button>
        <Button variant="ghost" onClick={() => setDocked((v) => !v)}>{docked ? 'Collapse' : 'Expand'} the bottom rail</Button>
      </div>
      <div className="flex h-72 flex-col overflow-hidden rounded border border-fg-08">
        <div className="flex flex-1 items-center justify-center kol-mono-12 text-meta">the page</div>
        <Rail mode="push" side="bottom" open={docked} height={140} resizable minSize={80} maxSize={240} header={<span className="kol-mono-12 text-meta">BOTTOM RAIL · drag its top edge</span>}>
          <p className="kol-mono-12 text-meta">Docked, pushing the page up.</p>
        </Rail>
      </div>
      <Rail side="bottom" grabber open={grab} onClose={() => setGrab(false)} header="Comments" height="calc(100% - 118px)" edge={false} shadow={false}>
        <p className="mt-16 text-center text-[13px] leading-[26px] text-oq-64">Give feedback, ask a question, or just leave a note.</p>
      </Rail>
      <Kit />
    </div>
  )
}

function Kit() {
  const [tab, setTab] = useState('generate')
  const [foot, setFoot] = useState('transport')
  const [loop, setLoop] = useState('on')
  const TABS = ['Generate', 'Style', 'Animation'].map((l) => ({ value: l.toLowerCase(), label: l }))
  const FOOT = ['Transport', 'Output', 'File'].map((l) => ({ value: l.toLowerCase(), label: l }))
  return (
    <div className="flex flex-col gap-2">
      <span className="kol-mono-12 text-meta">the kit, at the app tier (320, the overlay inset) — RailHeader · RailTabs · LabeledControlSection / RailRow · RailHint · RailActions · RailFoot</span>
      <div className="flex flex-col gap-6 rounded border border-fg-08" style={{ width: 'var(--kol-rail-w-app)', padding: 'var(--kol-pad-rail-app)' }}>
        <RailHeader title="Inspector" subtitle="Scanline · spaced drift" actions={<IconFrame name="refresh" variant="nav" size="sm" aria-label="Reset" onClick={() => {}} />} />
        <RailTabs tabs={TABS} value={tab} onChange={setTab} />
        <LabeledControlSection label="Source">
          <LabeledControl label="Type" align="fill"><Dropdown size="xs" className="w-full" options={[{ value: 'scanline', label: 'Scanline' }, { value: 'halftone', label: 'Halftone' }]} value="scanline" onChange={() => {}} ariaLabel="Type" /></LabeledControl>
          <LabeledControl label="Loop" align="end"><TabsRow variant="track" choice fill={false} tabs={[{ value: 'off', label: 'Off' }, { value: 'on', label: 'On' }]} value={loop} onChange={setLoop} ariaLabel="Loop" /></LabeledControl>
          <RailHint>Shift-drag a value for fine steps.</RailHint>
        </LabeledControlSection>
        <RailActions><Button size="xs">Randomise</Button><Button size="xs" variant="primary">Save as preset</Button></RailActions>
        <RailFoot tabs={FOOT} value={foot} onChange={setFoot}><RailActions row><Button size="xs" variant="primary">Play</Button><Button size="xs" variant="primary">Stop</Button></RailActions></RailFoot>
      </div>
    </div>
  )
}

export function Card() {
  return <Button>Open a rail</Button>
}
