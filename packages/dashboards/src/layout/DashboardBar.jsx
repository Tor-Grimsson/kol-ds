import { useRef } from 'react'
import { FilledTriggers, useMobile, useScrollFade } from '@kolkrabbi/kol-component'

/**
 * DashboardBar: The row over a dashboard's cards. What is live now at the left, the filter, the date and the menu at the right.
 *
 * On mobile it is one row and never two, and every button has a fill.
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
    <div {...rest} className={`flex h-8 items-center gap-2 ${className}`.trim()}>
      {lead && <div className="flex shrink-0 items-center">{lead}</div>}
      <div ref={row} data-density="phone"
        className={`flex items-center gap-2 ${scroll ? 'kol-scroll-fade--x -my-1.5 min-w-0 flex-1 overflow-x-auto py-1.5 [scrollbar-width:none] [&>*]:shrink-0' : 'ml-auto min-w-0'}`}>
        <FilledTriggers.Provider value>{children}</FilledTriggers.Provider>
      </div>
    </div>
  )
}
