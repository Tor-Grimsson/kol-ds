import { useState } from 'react'
import { ButtonGroup, Button } from '@kolkrabbi/kol-component'

export const stage = 'full'

export default function ButtonGroupPreview() {
  return (
    <ButtonGroup title="Ready to start?">
      <Button variant="accent">Get started</Button>
      <Button variant="outline">Learn more</Button>
    </ButtonGroup>
  )
}

export function examples() {
  const [time, setTime] = useState('5+0')
  return (
    <div className="flex w-full flex-col gap-10">
      <ButtonGroup align="left">
        <Button variant="accent">Save changes</Button>
        <Button variant="outline">Discard</Button>
      </ButtonGroup>
      <div className="flex items-center gap-4">
        <ButtonGroup layout="joined" variant="icons" className="w-24" options={[{ icon: 'rotate-left', ariaLabel: 'Rotate' }, { icon: 'flip-horizontal', ariaLabel: 'Flip horizontal', pressed: true }, { icon: 'flip-vertical', ariaLabel: 'Flip vertical' }]} />
        <ButtonGroup layout="joined" variant="icons" tone="sunken" options={[{ icon: 'grid-2x2', ariaLabel: 'Grid view', pressed: true }, { icon: 'view-list', ariaLabel: 'List view' }]} />
      </div>
      <div className="w-40">
        <ButtonGroup layout="joined" vertical size="xs" className="w-full" ariaLabel="Time control" value={time} onChange={setTime} options={[
          { value: 'Unlimited', label: 'Unlimited' },
          { value: '3+0', label: '3+0' },
          { value: '5+0', label: '5+0' },
          { value: '10+0', label: '10+0' },
        ]} />
      </div>
      <div className="flex w-[208px] flex-col gap-4">
        <ButtonGroup layout="wrap">
          <Button size="xs" variant="secondary">Type</Button>
          <Button size="xs" variant="secondary">Category</Button>
          <Button size="xs" variant="secondary">Preset</Button>
          <Button size="xs" variant="secondary">Settings</Button>
        </ButtonGroup>
        <ButtonGroup layout="grid">
          <Button size="xs" variant="secondary">Color</Button>
          <Button size="xs" variant="secondary">Motion Frame</Button>
        </ButtonGroup>
      </div>
    </div>
  )
}
