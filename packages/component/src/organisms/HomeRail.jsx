import Input from '../atoms/Input.jsx'
import { Fragment, useMemo, useRef, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import IconGlyph from '../utilities/IconGlyph.jsx'
import Rail from './Rail.jsx'
import RailHeader from '../molecules/RailHeader.jsx'
import NavRow from '../molecules/NavRow.jsx'
import AccountMenu from '../molecules/AccountMenu.jsx'
import Avatar from '../atoms/Avatar.jsx'
import Button from '../atoms/Button.jsx'
import { Menu, MenuHead, MenuTrigger } from '../molecules/Menu.jsx'
import { Tooltip } from '../utilities/Popover.jsx'
import SearchPopover from './SearchPopover.jsx'

/**
 * HomeRail: The rail outside a document. the rail outside a document, the file-browser rail as kol-fxr's Home draws it (moved into KOL by
 * plan-2026-12-06-media-kolbox 10.1 from fxr's `HomeRail.jsx`, the data as props): the head (the title as a Menu of
 * `homeMenu`, the host's `mark` in a ringed Avatar, an icon button at its right), the search field (a press opens
 * SearchPopover over it when `recent` is given), the place rows, the foldable Starred group, and the account chip with
 * its Menu at the foot. KOL's docked Rail, NavRow, MenuTrigger, AccountMenu and SearchPopover; it draws nothing of its own.
 *
 *   title       the head's label (default 'Home'); `mark` a node for the head's Avatar (16 in the trigger, 24 in the menu
 *               head: pass a function `(size) => node`, or a node used at both)
 *   homeMenu    the head's Menu groups; absent, the head is a plain RailHeader
 *   headAction  `{ icon, label, onClick }` the icon button at the head's right (unset: none)
 *   query, onQueryChange  the field's value; `onQueryClear` the x's press (default: an empty query)
 *   items       `[{ id, icon, iconColor, label, selected, onClick, disabled, hint, onDrop, action: { icon, label, run } }]`;
 *               a disabled row shows its `hint` in a tooltip; a row with `onDrop` takes `dropType` drags (lit while over);
 *               `count` at the row's right, hidden while the row's `action` button shows; `children` the rows under it, drawn while it is `open`, each with the same keys
 *   groups      `[{ id, label, items }]` titled lists under the places (a library's Shelves), the rows as `items`;
 *               a group with no `label` follows the one before it
 *   starred     the Starred group's rows (same keys); `starredLabel`; null draws no group
 *   account     `{ name, initial, picture }`; `accountMenu` the chip's Menu groups, and with none the picture and
 *               name stand alone, no button; null draws no foot
 *   children    in place of the places, the groups and Starred (a book's chapters); the head, the field and the foot stay
 *   recent      SearchPopover's `{ files, filters, searches, onSearch, onSubmit }`; `{...useSearch(model).field}` is the
 *               field and the panel whole
 */
const Hint = ({ label, children }) => <div className="flex *:flex-1"><Tooltip label={label}>{children}</Tooltip></div>

const INDENT = ['', 'pl-9', 'pl-13']

function DropRow({ i, dropType, level = 0 }) {
  const [over, setOver] = useState(false)
  const tree = <NavRow size={level ? 'xs' : 'sm'} icon={level ? undefined : i.icon} iconColor={i.iconColor} label={i.label} count={i.count} selected={!!i.selected} lit={over} disabled={i.disabled} onClick={i.onClick}
    aria-expanded={i.children ? !!i.open : undefined} className={INDENT[Math.min(level, 2)]} />
  const act = i.action && <Button size="xs" iconOnly={i.action.icon} iconSize={12} aria-label={i.action.label} onClick={i.action.run} data-row-action={i.id}
    className={`absolute top-0.5 right-1 ${i.selected ? '' : 'invisible group-hover:visible group-focus-within:visible'}`} />
  const wrap = `group relative ${i.selected ? '[&_.kol-nav-row-count]:invisible' : '[&:is(:hover,:focus-within)_.kol-nav-row-count]:invisible'}`
  if (!i.onDrop || !dropType) return act ? <div className={wrap}>{tree}{act}</div> : tree
  const takes = (e) => e.dataTransfer.types.includes(dropType)
  return (
    <div className={act ? wrap : undefined} data-drop-target={i.id} data-drop-over={over || undefined}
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
        <button type="button" aria-expanded={open} onClick={onToggle} className="kol-home-rail-group -ml-2 mobile:ml-2 flex h-8 items-center rounded-[var(--kol-radius-4)] text-left antialiased">
          <span className="kol-home-rail-group-chevron flex size-4 items-center justify-center"><IconGlyph name="chevron-down" className={`kol-rail-chevron ${open ? '' : '-rotate-90'}`} /></span>{label}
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
    <div className="flex h-12 items-center gap-2 px-2 mobile:px-(--kol-phone-margin)" data-rail-header data-home-head>
      <Menu aria-label={title} rootClassName="flex min-w-0 flex-1" minWidth={224} offset={4} onSelect={(r) => r.run?.()} groups={groups}
        head={<MenuHead className="mt-2 mb-2" avatar={<Avatar size="md" ring className="mb-1" initial={at(mark, 24)} />} label={title} />}
        trigger={({ open, props }) => (
          <MenuTrigger open={open} size="md" chevron leading={<Avatar size="24" ring initial={at(mark, 16)} />} {...props} data-home-menu
            className="kol-home-rail-trigger w-full min-w-0 !justify-start mobile:pl-2!"><span className="kol-home-rail-title kol-ui-document">{title}</span></MenuTrigger>
        )} />
      {action && <Button size="md" iconOnly={action.icon} iconSize={16} aria-label={action.label} onClick={action.onClick} data-home-inbox className="shrink-0" />}
    </div>
  )
}

export default function HomeRail({ title = 'Home', mark, homeMenu, headAction, account, accountMenu = [], query = '', onQueryChange, onQueryClear, items = [], groups = [], starred = [], starredLabel = 'Starred', recent, dropType, accountLabel = 'Account', searchLabel = 'Search', children }) {
  const [open, setOpen] = useState(true)
  const [panel, setPanel] = useState(false)
  const field = useRef(null)
  const over = useMemo(() => ({
    getBoundingClientRect: () => { const r = field.current.getBoundingClientRect(); return new DOMRect(r.left - 8, r.top - 8, r.width, r.height) },
    contains: (n) => !!field.current?.contains(n),
  }), [])
  const clear = onQueryClear ?? (() => onQueryChange?.(''))
  const [menu, setMenu] = useState(false)
  const chip = useRef(null)
  const initial = account?.initial?.toUpperCase() ?? <IconLoader name="user" size={14} />
  const row = (i, level = 0) => (
    <Fragment key={i.id}>
      {i.disabled && i.hint ? <Hint label={i.hint}><DropRow i={i} dropType={dropType} level={level} /></Hint> : <DropRow i={i} dropType={dropType} level={level} />}
      {i.open && i.children?.map((c) => row(c, level + 1))}
    </Fragment>
  )
  return (
    <Rail mode="docked" side="left" aria-label={title} className="kol-home-rail"
      header={<HomeHead title={title} mark={mark} groups={homeMenu} action={headAction} />}
      footer={account !== null && (
        <div className="-ml-1 mr-1 flex h-6 items-center gap-2 mobile:mx-2" data-rail-account>
          {accountMenu.flat().length > 0 ? (
            <>
              <Tooltip asChild label={accountLabel}>
                <span ref={chip} className="flex min-w-0 flex-1">
                  <AccountMenu compact showName initial={initial} src={account?.picture} name={account?.name} aria-expanded={menu} onClick={() => setMenu((o) => !o)} data-account />
                </span>
              </Tooltip>
              <Menu aria-label={accountLabel} anchor={chip} open={menu} onClose={() => setMenu(false)} onSelect={(r) => r.run?.()} groups={accountMenu} />
            </>
          ) : (
            <span className="flex min-w-0 flex-1 items-center gap-2" data-account>
              <Avatar initial={initial} src={account?.picture} size="xs" />
              <span className="kol-account-name min-w-0 truncate">{account?.name}</span>
            </span>
          )}
        </div>
      )}
    >
      <div className="flex flex-col gap-1 px-2 pb-3 mobile:px-(--kol-phone-margin)">
        <div ref={field} onFocus={() => recent && setPanel(true)}>
          <Input type="search" size="md" placeholder={searchLabel} aria-label={searchLabel} value={query} onChange={(e) => onQueryChange?.(e.target.value)} onClear={clear} className="mb-1.5" />
        </div>
        {recent && <SearchPopover anchor={over} open={panel} onClose={() => setPanel(false)} query={query} onQueryChange={onQueryChange} onClear={clear} placeholder={searchLabel} {...recent} />}
        {children ?? (
          <>
            {items.map((i) => row(i))}
            {groups.map((g) => (
              <Fragment key={g.id}>
                {g.label && <p className="kol-ui-help px-2 pb-1 pt-4 text-oq-64">{g.label}</p>}
                {g.items.map((i) => row(i))}
              </Fragment>
            ))}
            {starred && <Group label={starredLabel} open={open} onToggle={() => setOpen((o) => !o)}>{starred.map((i) => row(i))}</Group>}
          </>
        )}
      </div>
    </Rail>
  )
}
