import { useState } from 'react'
import { Button, Rail, RailHeader } from '@kolkrabbi/kol-component'

const PLANS = [
  { id: 'month', label: 'Monthly', note: '12 € a month' },
  { id: 'year', label: 'Yearly', note: '120 € a year, two months free' },
  { id: 'team', label: 'Team', note: '40 € a month for five people' },
]

export default function RailBasic() {
  const [open, setOpen] = useState(false)
  const [plan, setPlan] = useState('month')
  const close = () => setOpen(false)
  return (
    <>
      <Button size="md" variant="secondary" onClick={() => setOpen(true)}>Change plan</Button>
      <Rail side="right" variant="app" open={open} onClose={close} header={<RailHeader title="Plan" subtitle="Pick how you pay. It changes on your next bill." />}
        footer={<div className="grid grid-cols-2 gap-2"><Button size="md" variant="secondary" className="w-full justify-center" onClick={close}>Cancel</Button><Button size="md" variant="primary" className="w-full justify-center" onClick={close}>Save</Button></div>}>
        <div role="radiogroup" aria-label="Plan" className="flex flex-col gap-2">
          {PLANS.map((p) => (
            <button key={p.id} type="button" role="radio" aria-checked={plan === p.id} onClick={() => setPlan(p.id)}
              className={`flex flex-col items-start gap-0.5 rounded-[var(--kol-radius-12)] p-3 text-left ${plan === p.id ? 'bg-(--kol-state-on)' : 'bg-(--kol-state-rest) hover:bg-(--kol-state-hover)'}`}>
              <span className="kol-field-label">{p.label}</span>
              <span className="kol-field-description">{p.note}</span>
            </button>
          ))}
        </div>
      </Rail>
    </>
  )
}
