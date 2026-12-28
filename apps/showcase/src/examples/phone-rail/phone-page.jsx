import { useState } from 'react'
import { Button, Input, LabeledControl } from '@kolkrabbi/kol-component'
import { PhoneDeskOnly, PhonePage, PhoneRail, PhoneRailPage, PhoneRow } from '@kolkrabbi/kol-shell'

export const title = 'A list screen'
export const text = 'PhonePage with its rows. The round button opens a form in the rail, and the last row stands in for a screen a phone does not carry.'
export const fill = true
export const height = 560

const FILES = [['Harbour', 'Edited today'], ['Lighthouse', 'Edited yesterday'], ['Breakwater', 'Edited last week']]

export default function Example() {
  const [form, setForm] = useState(false)
  const [desk, setDesk] = useState(false)
  const [name, setName] = useState('Untitled')
  return (
    <div className="relative mx-auto h-full w-[390px] max-w-full overflow-hidden bg-surface-primary [contain:paint]">
      {desk
        ? <PhoneDeskOnly title="Print" note="Printing is built for a desk. Open it on a wider screen." actions={[{ label: 'Files', onPress: () => setDesk(false) }]} />
        : (
          <PhonePage title="Files" end={<Button iconOnly="plus" radius="full" variant="accent" aria-label="New file" onClick={() => setForm(true)} />}>
            {FILES.map(([label, sub]) => <PhoneRow key={label} title={label} sub={sub} onClick={() => {}} />)}
            <PhoneRow title="Print" sub="On a desk" onClick={() => setDesk(true)} />
          </PhonePage>
        )}
      {form && (
        <PhoneRail label="New file" rest="full" top="safe" bottomClear={0} onRest={(r) => r === 'min' && setForm(false)} onCloseCatalog={() => setForm(false)}
          catalog={(
            <PhoneRailPage title="New file" onClose={() => setForm(false)}>
              <LabeledControl label="Name"><Input value={name} onChange={(e) => setName(e.target.value)} aria-label="Name" /></LabeledControl>
            </PhoneRailPage>
          )} />
      )}
    </div>
  )
}
