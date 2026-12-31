import { useState } from 'react'
import { MobileWork, PhoneWindowRail } from '@kolkrabbi/kol-shell'

export const title = 'Work, with its tools in a bar'
export const text = 'For a screen that is worked on all over, such as a rack. The tools stand in the bar at the foot, lit when they are on, and what `over` holds stands above it.'
export const fill = true
export const height = 640

const MODULES = ['Clock', 'Ramp', 'Mixer', 'Filter', 'Delay', 'Output', 'Scope', 'Noise']

export default function Example() {
  const [on, setOn] = useState({ output: true })
  const [find, setFind] = useState(false)
  const tool = (icon, label, key) => ({ icon, label, lit: !!on[key], onClick: () => setOn((o) => ({ ...o, [key]: !o[key] })) })
  return (
    <div className="relative mx-auto h-[640px] w-[390px] max-w-full overflow-hidden [contain:paint]" data-mobile-frame>
      <MobileWork title="matrix" sub="Math Rack" nameLabel="Choose a rack" onName={() => {}} onBack={() => {}} more={[[{ label: 'Rename', run: () => {} }]]} zoom
        over={on.output && <img src="/samples/photos/tt-05.jpg" alt="The output" className="ml-auto block h-24 w-40 rounded-(--kol-radius-8) object-cover" />}
        tools={[tool('play', 'Run', 'run'), tool('plus', 'Modules', 'modules'), tool('cable-on', 'Patch', 'patch'), tool('image', 'Output', 'output'), { icon: 'search', label: 'Search', onClick: () => setFind(true) }]}>
        <div className="grid grid-cols-2 gap-2">
          {MODULES.map((m) => <div key={m} className="h-40 rounded-(--kol-radius-8) bg-surface-secondary p-3 text-(length:--kol-phone-text-1) leading-(--kol-phone-text-1-lh)">{m}</div>)}
        </div>
      </MobileWork>
      {find && <PhoneWindowRail title="Search" onClose={() => setFind(false)} fit>{MODULES.join(', ')}</PhoneWindowRail>}
    </div>
  )
}
