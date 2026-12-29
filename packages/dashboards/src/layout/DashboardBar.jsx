import { useRef } from 'react'
import { FilledTriggers, useMobile, useScrollFade } from '@kolkrabbi/kol-component'

const CHIPS = {
  '--kol-btn-h': 'var(--kol-ctl-44)',
  '--kol-btn-r': 'calc(var(--kol-ctl-44) / 2)',
  '--kol-btn-px': '10px',
  '--kol-btn-gap': '6px',
  '--kol-btn-size': 'var(--kol-phone-text-2)',
  '--kol-btn-lh': 'var(--kol-phone-text-2-lh)',
  '--kol-btn-weight': 'var(--kol-phone-weight)',
  '--kol-btn-tone-border-w': '4px',
  '--kol-btn-tone-border': 'transparent',
  '--kol-state-rest': 'var(--kol-ui-field)',
  '--kol-state-on': 'var(--kol-ui-field-strong)',
  '--kol-btn-tone-fg': 'var(--kol-surface-on-primary)',
}
const CHIP_ROW = 'flex items-center [&_.kol-btn]:bg-clip-padding [&_.kol-btn]:border-4! [&_.kol-btn]:border-transparent!'
/**
 * DashboardBar: The row over a dashboard's cards. What is live now at the left, the filter, the date and the menu at the right.
 *
 * On mobile it is one row and never two: each button is a chip with a fill, 36 to the eye and 44 to the finger.
 *
 * @param {ReactNode} [lead]          at the left; on mobile keep it to a dot and a number
 * @param {boolean}   [scroll=false]  on mobile the chips start at the left and scroll sideways, with a fade where more lies
 * @param {ReactNode} children        the buttons: `MenuFilter`, `DatePicker`, `MenuMore`, `MenuTrigger`, `Button`; on mobile the bar fills every one that is a `MenuTrigger`
 * @param {string}    [className]
 */
export default function DashboardBar({ lead, scroll = false, children, className = '', ...rest }) {
  const mobile = useMobile()
  const row = useRef(null)
  useScrollFade(row, mobile && scroll, 'x')
  if (!mobile) return (
    <div {...rest} className={`flex flex-wrap items-center gap-2 ${className}`.trim()}>
      {lead}
      <div className="flex flex-wrap items-center justify-end gap-2 ml-auto min-w-0">{children}</div>
    </div>
  )
  return (
    <div {...rest} className={`flex h-11 items-center gap-2 ${className}`.trim()}>
      {lead && <div className="flex shrink-0 items-center">{lead}</div>}
      <div ref={row} data-density="desk" style={CHIPS}
        className={`${CHIP_ROW} ${scroll ? 'kol-scroll-fade--x -mx-1 min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] [&>*]:shrink-0' : '-mr-1 ml-auto min-w-0'}`}>
        <FilledTriggers.Provider value>{children}</FilledTriggers.Provider>
      </div>
    </div>
  )
}
