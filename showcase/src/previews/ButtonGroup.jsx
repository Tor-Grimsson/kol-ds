import { useState } from 'react'
import { ButtonGroup, Button } from '@kolkrabbi/kol-component'

export const stage = 'full'

export default function ButtonGroupPreview() {
  return (
    <ButtonGroup title="Ready to start?">
      <Button tone="accent">Get started</Button>
      <Button tone="outline">Learn more</Button>
    </ButtonGroup>
  )
}

export function examples() {
  const [time, setTime] = useState('5+0')
  return (
    <div className="flex w-full flex-col gap-10">
      <ButtonGroup align="left">
        <Button tone="accent">Save changes</Button>
        <Button tone="outline">Discard</Button>
      </ButtonGroup>
      <div className="flex items-center gap-4">
        <ButtonGroup layout="joined" variant="icons" className="w-24" options={[{ icon: 'rotate-left', ariaLabel: 'Rotate' }, { icon: 'flip-horizontal', ariaLabel: 'Flip horizontal', pressed: true }, { icon: 'flip-vertical', ariaLabel: 'Flip vertical' }]} />
        <ButtonGroup layout="joined" variant="icons" tone="sunken" options={[{ icon: 'grid-2x2', ariaLabel: 'Grid view', pressed: true }, { icon: 'view-list', ariaLabel: 'List view' }]} />
      </div>
      <div className="w-40">
        <ButtonGroup layout="joined" vertical size="sm" className="w-full" ariaLabel="Time control" value={time} onChange={setTime} options={[
          { value: 'Unlimited', label: 'Unlimited' },
          { value: '3+0', label: '3+0' },
          { value: '5+0', label: '5+0' },
          { value: '10+0', label: '10+0' },
        ]} />
      </div>
      <div className="flex w-[208px] flex-col gap-4">
        <ButtonGroup layout="wrap">
          <Button size="sm" tone="primary">Type</Button>
          <Button size="sm" tone="primary">Category</Button>
          <Button size="sm" tone="primary">Preset</Button>
          <Button size="sm" tone="primary">Settings</Button>
        </ButtonGroup>
        <ButtonGroup layout="grid">
          <Button size="sm" tone="primary">Color</Button>
          <Button size="sm" tone="primary">Motion Frame</Button>
        </ButtonGroup>
      </div>
    </div>
  )
}
