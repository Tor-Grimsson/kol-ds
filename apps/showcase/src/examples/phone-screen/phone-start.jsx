import { useState } from 'react'
import { PhoneHero, PhoneListRow, PhonePress, PhoneScreen, PhoneSection, PhoneStack, PhoneStrip, PhoneWindowRail } from '@kolkrabbi/kol-shell'

export const title = 'A start screen'
export const text = 'A picture, a field press and the screen\'s one filled press, then plain presses. The field opens a window that comes up from the foot.'
export const fill = true
export const height = 640

const LENGTHS = ['5 minutes', '15 minutes', '30 minutes', 'One hour']

export default function Example() {
  const [length, setLength] = useState(LENGTHS[1])
  const [picking, setPicking] = useState(false)
  return (
    <div className="relative mx-auto h-full w-[390px] max-w-full overflow-hidden bg-surface-primary [contain:paint]">
      <PhoneScreen bar={{ title: 'Focus' }}>
        <PhoneHero icon="clock" />
        <PhoneStack>
          <PhonePress field icon="clock-solid" onClick={() => setPicking(true)}>{length}</PhonePress>
          <PhonePress tone="accent">Start</PhonePress>
          <PhonePress icon="settings-sliders-solid">More</PhonePress>
        </PhoneStack>
        <PhoneSection title="Recent" count={3} more="View all" onMore={() => {}}>
          <PhoneStrip>
            {['Reading', 'Writing', 'Drawing'].map((name) => <div key={name} className="flex size-28 shrink-0 items-end rounded-(--kol-phone-ctl-radius) bg-surface-secondary p-3 text-(length:--kol-phone-text-2) leading-(--kol-phone-text-2-lh) [font-weight:var(--kol-phone-weight-strong)]">{name}</div>)}
          </PhoneStrip>
        </PhoneSection>
        {picking && (
          <PhoneWindowRail title="Length" onClose={() => setPicking(false)} flush>
            {LENGTHS.map((l) => <PhoneListRow key={l} icon="clock" label={l} lit={l === length} onClick={() => { setLength(l); setPicking(false) }} />)}
          </PhoneWindowRail>
        )}
      </PhoneScreen>
    </div>
  )
}
