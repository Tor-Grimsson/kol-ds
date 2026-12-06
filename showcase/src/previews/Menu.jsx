import { useState } from 'react'
import { IconIdentity } from '@kolkrabbi/kol-identity'
import { Avatar, Button, Menu, MenuHead, MenuTrigger } from '@kolkrabbi/kol-component'
import { CONTROL_TONES, ALIGNS, toneWrap } from '../lib/controls.js'

/* Index card: the closed trigger — the open panel is portalled to <body> (see previews/MenuItem.jsx) */
export function Card() {
  return <Menu items={[]} trigger={({ open, props }) => <MenuTrigger open={open} icon="filter-lines" {...props}>Filter</MenuTrigger>} />
}

/* the base: a MenuTrigger and rows as data — a MenuLabel, rows with icons, the dot (the current pick) and key caps, a MenuDivider, a flyout
 * (MenuFlyout) and a disabled row with its reason; `search` puts the field above the rows */
export const variants = ['rows', 'search', 'groups', 'head', 'tall', 'long']
export const tones = CONTROL_TONES
export const aligns = ALIGNS

const noop = () => {}
const ROWS = [
  { heading: 'Graph interval' },
  { label: 'Hours', kbd: 'H', onClick: noop },
  { label: 'Days', kbd: 'D', current: true, indicator: 'dot', onClick: noop },
  { divider: true },
  { label: 'Location', icon: 'pushpin', items: [{ label: 'Country', onClick: noop }, { label: 'City', onClick: noop }] },
  { label: 'Screen size', icon: <IconIdentity name="monitor" size={16} />, disabled: true, tooltip: 'Not available' },
  { label: 'Export stats', trailing: 'download', onClick: noop },
]
const PROPS = ['Author', 'Category', 'Plan', 'Theme'].map((label) => ({ label, onClick: noop }))
/* groups: the menu open beside its anchor, a group title, a check, a key cap, a tag, a child menu */
const GROUPS = [
  [{ label: 'New file', shortcut: '⌘N' }, { label: 'Open…', shortcut: '⌘O' }],
  { title: 'View', rows: [{ label: 'Rulers', check: true }, { label: 'Outlines', check: false, tag: 'beta' }] },
  [{ label: 'Export', submenu: [[{ label: 'PNG' }, { label: 'SVG' }]] }, { label: 'Print', disabled: true }],
]
function GroupsMenu() {
  const [anchor, setAnchor] = useState(null)
  const [open, setOpen] = useState(true)
  return (
    <div className="flex min-h-[380px] w-full items-start justify-center">
      <span ref={setAnchor}><Button pressed={open} onClick={() => setOpen(!open)}>Menu</Button></span>
      {anchor && <Menu anchor={anchor} open={open} onClose={() => setOpen(false)} groups={GROUPS} aria-label="File" placement="right-start" />}
    </div>
  )
}

/* tall (2026-12-04): `size="lg"`, rows 40, as Figma's Create menu (MenuKolboxAsFigma) */
const TALL = [
  { label: 'New patch', icon: 'grid', onClick: noop },
  { label: 'New tuned form', icon: 'pen-tool', onClick: noop },
  { divider: true },
  { label: 'New folder…', icon: 'folder', onClick: noop },
  { label: 'Open file…', icon: 'upload', onClick: noop },
]

export default function MenuPreview({ variant = 'rows', tone, align = 'start' }) {
  if (variant === 'groups') return <GroupsMenu />
  /* long (2026-12-04): a trigger that fills a 200 rail head, its long name cut, the chevron in place (ButtonKolboxTriggerPillFocus) */
  if (variant === 'long') return (
    <div className={`flex min-h-[380px] w-full items-start justify-center ${toneWrap(tone)}`}>
      <Menu align={align} rootClassName="flex w-[200px] min-w-0" items={ROWS}
        trigger={({ open, props }) => <MenuTrigger open={open} size="lg" leading={<Avatar initial="K" size="24" />} chevron className="w-full min-w-0" {...props}>Kolkrabbi studio workspace, the long name</MenuTrigger>} />
    </div>
  )
  if (variant === 'tall') return (
    <div className={`flex min-h-[380px] w-full items-start justify-center ${toneWrap(tone)}`}>
      <Menu align={align} defaultOpen stayOpen size="lg" minWidth={224} items={TALL}
        trigger={({ open, props }) => <MenuTrigger open={open} chevron {...props}>More</MenuTrigger>} />
    </div>
  )
  /* head (2026-12-03): a lg trigger with a leading Avatar and the chevron, the menu headed by the avatar over the name */
  if (variant === 'head') return (
    <div className={`flex min-h-[380px] w-full items-start justify-center ${toneWrap(tone)}`}>
      <Menu align={align} defaultOpen stayOpen minWidth={232} items={ROWS}
        head={<MenuHead avatar={<Avatar initial="K" size="md" />} label="Kolkrabbi" />}
        trigger={({ open, props }) => <MenuTrigger open={open} size="lg" leading={<Avatar initial="K" size="24" ring />} chevron {...props}>Kolkrabbi</MenuTrigger>} />
    </div>
  )
  return (
    <div className={`flex min-h-[380px] w-full items-start justify-center ${toneWrap(tone)}`}>
      <Menu key={variant + align} align={align} defaultOpen stayOpen minWidth={variant === 'search' ? 280 : 224}
        search={variant === 'search' ? {} : undefined} items={variant === 'search' ? PROPS : ROWS}
        trigger={({ open, props }) => <MenuTrigger open={open} {...props}>{variant === 'search' ? 'Properties' : 'Menu'}</MenuTrigger>} />
    </div>
  )
}
