import { useMemo, useRef, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import Rail from './Rail.jsx'
import RailHeader from '../molecules/RailHeader.jsx'
import NavRow from '../molecules/NavRow.jsx'
import AccountMenu from '../molecules/AccountMenu.jsx'
import Avatar from '../atoms/Avatar.jsx'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import { Menu, MenuHead, MenuTrigger } from '../molecules/Menu.jsx'
import { Tooltip } from '../utilities/Popover.jsx'
import SearchPopover from './SearchPopover.jsx'

/**
 * HomeRail — the rail outside a document, Figma's file-browser rail as kol-fxr's Home draws it (moved into KOL by
 * plan-2026-12-06-media-kolbox 10.1 from fxr's `HomeRail.jsx`, the data as props): the head (the title as a Menu of
 * `homeMenu`, the host's `mark` in a ringed Avatar, an icon button at its right), the search field (a press opens
 * SearchPopover over it when `recent` is given), the place rows, the foldable Starred group, and the account chip with
 * its Menu at the foot. KOL's docked Rail, NavRow, MenuTrigger, AccountMenu and SearchPopover; it draws nothing of its own.
 *
 *   title       the head's label (default 'Home'); `mark` a node for the head's Avatar (16 in the trigger, 24 in the menu
 *               head: pass a function `(size) => node`, or a node used at both)
 *   homeMenu    the head's Menu groups; absent, the head is a plain RailHeader
 *   headAction  `{ icon, label, onClick }` the icon button at the head's right (unset: none)
 *   query, onQueryChange  the field's value
 *   items       `[{ id, icon, iconColor, label, selected, onClick, disabled, hint, onDrop, action: { icon, label, run } }]`;
 *               a disabled row shows its `hint` in a tooltip; a row with `onDrop` takes `dropType` drags (lit while over)
 *   starred     the Starred group's rows (same keys); `starredLabel`
 *   account     `{ name, initial, picture }`; `accountMenu` the chip's Menu groups
 *   recent      SearchPopover's `{ files, filters, searches, onSearch }`
 */
const Hint = ({ label, children }) => <div className="flex *:flex-1"><Tooltip label={label}>{children}</Tooltip></div>

function DropRow({ i, dropType }) {
  const [over, setOver] = useState(false)
  const tree = <NavRow icon={i.icon} iconColor={i.iconColor} label={i.label} selected={!!i.selected} lit={over} disabled={i.disabled} onClick={i.onClick} />
  /* a row's own button: beside the row, shown while the row is the place on screen or under the pointer */
  const act = i.action && <Button size="sm" iconOnly={i.action.icon} iconSize={12} aria-label={i.action.label} onClick={i.action.run} data-row-action={i.id}
    className={`absolute top-0.5 right-1 ${i.selected ? '' : 'invisible group-hover:visible group-focus-within:visible'}`} />
  if (!i.onDrop || !dropType) return act ? <div className="group relative">{tree}{act}</div> : tree
  const takes = (e) => e.dataTransfer.types.includes(dropType)
  return (
    <div className={act ? 'group relative' : undefined} data-drop-target={i.id} data-drop-over={over || undefined}
      onDragOver={(e) => { if (!takes(e)) return; e.preventDefault(); e.dataTransfer.dropEffect = 'move'; setOver(true) }}
      onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOver(false) }}
      onDrop={(e) => { if (!takes(e)) return; e.preventDefault(); setOver(false); i.onDrop(JSON.parse(e.dataTransfer.getData(dropType))) }}>
      {tree}{act}
    </div>
  )
}

function Group({ label, open, onToggle, children }) {
  return (
    <>
      <div className="flex h-8 items-center justify-between">
        {/* Figma's group head: the chevron a 16 box at the rail's edge in the ink at 40%, the label after it, 11 / 16 at 550 */}
        <button type="button" aria-expanded={open} onClick={onToggle} className="kol-home-rail-group -ml-2 flex h-8 items-center rounded-[var(--kol-radius-4)] text-left antialiased">
          <span className="kol-home-rail-group-chevron flex size-4 items-center justify-center"><IconLoader name="chevron-down" size={12} className={open ? '' : '-rotate-90'} /></span>{label}
        </button>
      </div>
      {open && children}
    </>
  )
}

const at = (mark, size) => (typeof mark === 'function' ? mark(size) : mark)

function HomeHead({ title, mark, groups, action }) {
  if (!groups?.length) return <RailHeader docked title={title} />
  return (
    <div className="flex h-12 items-center gap-2 px-2" data-rail-header data-home-head>
      <Menu aria-label={title} rootClassName="flex min-w-0 flex-1" minWidth={224} offset={4} onSelect={(r) => r.run?.()} groups={groups}
        head={<MenuHead className="mt-2 mb-2" avatar={<Avatar size="md" ring className="mb-1" initial={at(mark, 24)} />} label={title} />}
        trigger={({ open, props }) => (
          <MenuTrigger open={open} size="lg" chevron leading={<Avatar size="24" ring initial={at(mark, 16)} />} {...props} data-home-menu
            className="kol-home-rail-trigger w-full min-w-0 !justify-start"><span className="kol-home-rail-title kol-ui-document">{title}</span></MenuTrigger>
        )} />
      {action && <Button size="lg" iconOnly={action.icon} iconSize={16} aria-label={action.label} onClick={action.onClick} data-home-inbox className="shrink-0" />}
    </div>
  )
}

export default function HomeRail({ title = 'Home', mark, homeMenu, headAction, account, accountMenu = [], query = '', onQueryChange, items = [], starred = [], starredLabel = 'Starred', recent, dropType, accountLabel = 'Account', searchLabel = 'Search' }) {
  const [open, setOpen] = useState(true)
  const [panel, setPanel] = useState(false)
  const field = useRef(null)
  /* the panel lies over the rail's top: its corner 8 up and left of the field's, so its own field sits on this one */
  const over = useMemo(() => ({
    getBoundingClientRect: () => { const r = field.current.getBoundingClientRect(); return new DOMRect(r.left - 8, r.top - 8, r.width, r.height) },
    contains: (n) => !!field.current?.contains(n),
  }), [])
  const [menu, setMenu] = useState(false)
  const chip = useRef(null)
  /* signed out the circle holds the person glyph, never empty */
  const initial = account?.initial?.toUpperCase() ?? <IconLoader name="user" size={14} />
  const row = (i) => <DropRow key={i.id} i={i} dropType={dropType} />
  return (
    <Rail variant="kolbox" side="left" aria-label={title} className="kol-home-rail"
      header={<HomeHead title={title} mark={mark} groups={homeMenu} action={headAction} />}
      footer={(
        <div className="kol-home-rail-foot relative flex h-12 items-center gap-2 px-3" data-rail-account>
          <Tooltip asChild label={accountLabel}>
            <span ref={chip} className="flex min-w-0 flex-1">
              <AccountMenu compact showName initial={initial} src={account?.picture} name={account?.name} aria-expanded={menu} onClick={() => setMenu((o) => !o)} data-account />
            </span>
          </Tooltip>
          <Menu aria-label={accountLabel} anchor={chip} open={menu} onClose={() => setMenu(false)} onSelect={(r) => r.run?.()} groups={accountMenu} />
        </div>
      )}
    >
      <div className="flex flex-col gap-1 px-2 pb-3">
        <div ref={field} onFocus={() => recent && setPanel(true)}>
          <Input size="md" iconLeft="search" placeholder={searchLabel} aria-label={searchLabel} type="search" value={query} onChange={(e) => onQueryChange?.(e.target.value)} preset="rail" className="kol-search-field mb-1.5" />
        </div>
        {recent && <SearchPopover anchor={over} open={panel} onClose={() => setPanel(false)} query={query} onQueryChange={onQueryChange} placeholder={searchLabel} {...recent} />}
        {items.map((i) => (i.disabled && i.hint ? <Hint key={i.id} label={i.hint}>{row(i)}</Hint> : row(i)))}
        <Group label={starredLabel} open={open} onToggle={() => setOpen((o) => !o)}>{starred.map(row)}</Group>
      </div>
    </Rail>
  )
}
