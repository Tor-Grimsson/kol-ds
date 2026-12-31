import { useState } from 'react'
import { Button, ButtonGroup, LabeledControl, LeftRail, NavRow } from '@kolkrabbi/kol-component'

export const title = 'Sections and a foot'
export const text = 'A section with `defaultOpen: false` starts closed. `footer` stays in view while the sections scroll.'
export const height = 384
export const fill = true

const VERSIONS = ['First light', 'Square', 'Upright', 'Wide', 'Black and white', 'Print', 'For the web', 'Older']
const INFO = [['Camera', 'X100V'], ['Lens', '23 mm'], ['Size', '6240 × 4160']]

export default function Example() {
  const [version, setVersion] = useState('Square')
  return (
    <div className="flex h-[382px]">
      <LeftRail file="Harbour" place="Files"
        sections={[
          { label: 'Info', defaultOpen: false, children: INFO.map(([label, value]) => <LabeledControl key={label} horizontal label={label}><span className="kol-ui-label">{value}</span></LabeledControl>) },
          { label: 'Versions', children: VERSIONS.map((v) => <NavRow key={v} size="xs" label={v} selected={v === version} onClick={() => setVersion(v)} />) },
        ]}
        footer={<ButtonGroup columns={2}><Button variant="primary">Copy</Button><Button variant="primary">Paste</Button></ButtonGroup>} />
    </div>
  )
}
