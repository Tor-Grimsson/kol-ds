import { useState } from 'react'
import { Button, Card, TabsRow } from '@kolkrabbi/kol-component'

const TABS = [
  { value: 'order', label: 'Order' },
  { value: 'delivery', label: 'Delivery' },
  { value: 'receipt', label: 'Receipt' },
]

const PANELS = {
  order: { title: 'Your order', description: 'Two prints on cotton rag.', body: 'Harbour at dawn, 40 by 50, and one copy at 30 by 40 as a gift.', action: 'Change order' },
  delivery: { title: 'Delivery', description: 'Sent in a hard tube.', body: 'It leaves the studio in three days and takes two to five more.', action: 'Change address' },
  receipt: { title: 'Receipt', description: 'Paid on 12 December.', body: 'The receipt goes to your email, and you can print it from here.', action: 'Print receipt' },
}

export default function TabsRowTrack() {
  const [tab, setTab] = useState('order')
  const panel = PANELS[tab]
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <TabsRow variant="track" size="md" className="self-start" ariaLabel="Order" tabs={TABS} value={tab} onChange={setTab} />
      <div role="tabpanel" aria-label={panel.title}>
        <Card title={panel.title} description={panel.description} footer={<Button size="md" variant="primary">{panel.action}</Button>}>
          {panel.body}
        </Card>
      </div>
    </div>
  )
}
