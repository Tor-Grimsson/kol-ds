import { Menu, MenuTrigger } from '../molecules/Menu.jsx'
import { MenuList } from '../molecules/MenuList.jsx'
import Calendar from '../molecules/Calendar.jsx'
import { toDate } from '../utilities/calendarDates.js'

/**
 * DatePicker: A button that opens dates to pick. A button that opens a month to pick a date from, a list of choices, or both.
 *
 * @param {Array}               [groups=[]]        ready-made choices, `[[{ key, label, kbd }]]`, with a line between groups; none, the month opens alone
 * @param {string}              [value]            the key of the picked choice
 * @param {Function}            [onChange]         `(key) => void`; a custom range key is yours to open
 * @param {Date|string|Object}  [date]             the picked date in the month; with `range`, `{ from, to }`
 * @param {Function}            [onDate]           `(next) => void`; set beside `groups`, the month opens beside the choices
 * @param {boolean}             [range=false]      the month picks a first and a last day
 * @param {Date|string}         [min]              the first day the month lets you pick
 * @param {Date|string}         [max]              the last day the month lets you pick
 * @param {ReactNode}           [label]            the button's text; unset, the picked date
 * @param {string}              [placeholder='Pick a date']  the button's text while no date is picked
 * @param {string}              [icon='calendar']  the button's icon
 * @param {ReactNode}           [iconComponent]    your own icon in place of the KOL one
 * @param {Object}              [compare]          `{ label, kbd, onClick }`, a row under the choices to compare with the period before
 * @param {'start'|'end'}       [align='end']      the button's edge the menu lines up with
 * @param {number}              [minWidth=224]     the menu's least width
 * @param {'xs'|'md'}           [size='xs']        the button's height, 24 or 32
 * @param {boolean}             [filled]           a grey fill at rest; unset, filled when `onDate` is set
 */
export default function DatePicker({
  groups = [], value, onChange, date, onDate, range = false, min, max, label, placeholder = 'Pick a date',
  icon = 'calendar', iconComponent, compare, align = 'end', minWidth = 224, size, filled,
}) {
  const items = [
    ...groups.flatMap((g, i) => [
      ...(i > 0 ? [{ divider: true }] : []),
      ...g.map((r) => ({ key: r.key, label: r.label, current: r.key === value, indicator: r.key === value ? 'dot' : undefined, kbd: r.kbd, onClick: () => onChange?.(r.key) })),
    ]),
    ...(compare ? [{ divider: true }, { key: 'compare', label: compare.label, kbd: compare.kbd, onClick: compare.onClick }] : []),
  ]
  const trigger = (text) => ({ open, props }) => <MenuTrigger open={open} icon={icon} iconComponent={iconComponent} size={size} filled={filled ?? (onDate ? true : undefined)} {...props}>{text}</MenuTrigger>
  if (groups.length > 0 && !onDate) return <Menu align={align} minWidth={minWidth} offset={8} items={items} trigger={trigger(label)} />
  const day = (d) => (d ? toDate(d).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : '')
  const picked = range ? (date?.from ? `${day(date.from)}${date.to ? ` – ${day(date.to)}` : ''}` : '') : day(date)
  return (
    <Menu align={align} minWidth={minWidth} offset={8} items={[]} trigger={trigger(label ?? (picked || placeholder))}>
      {() => {
        const month = (
          <Calendar autoFocus value={date} range={range} min={min} max={max}
            onChange={onDate} />
        )
        return items.length > 0
          ? <div className="flex gap-2"><div className="flex min-w-40 flex-col"><MenuList items={items} /></div>{month}</div>
          : month
      }}
    </Menu>
  )
}
