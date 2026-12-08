import { useEffect, useState } from 'react'
import {
  Menu, MenuTrigger, MenuHead, Avatar, Dropdown, ButtonSplit, Button, ContextMenu, useContextMenu, MenuList,
} from '@kolkrabbi/kol-component'
import Specimen from '../Specimen.jsx'

/* WHICH MENU GOES WITH WHICH TRIGGER (plan-2026-12-06-media-kolbox 8.2, P25): fxr's nine menus, each beside its trigger
 * drawn in KOL. Every list is `MenuList`, its variant by row (8.1): `plain` (label and key), `choice` (a ✓ column),
 * `icon` (a glyph column). The page wears kolbox while it is open, so the menus read as fxr's (`public/fxr-menus/`). */

const PAIRS = [
  { n: 1, title: "Home's account", trigger: 'Menu (MenuTrigger)', variant: 'icon' },
  { n: 2, title: "Home's sort", trigger: 'Dropdown', variant: 'choice' },
  { n: 3, title: "A file's right-click", trigger: 'ContextMenu', variant: 'icon, a choice submenu' },
  { n: 4, title: 'Not signed in', trigger: 'Menu (the account chip)', variant: 'icon' },
  { n: 5, title: "The editor's file", trigger: 'Menu (MenuTrigger)', variant: 'plain' },
  { n: 6, title: 'The play split', trigger: 'ButtonSplit', variant: 'choice with icons' },
  { n: 7, title: 'Zoom', trigger: 'Menu (a field head)', variant: 'plain' },
  { n: 8, title: 'Effects +', trigger: 'Menu (an icon Button)', variant: 'icon' },
  { n: 9, title: "Home's More", trigger: 'Menu (size lg)', variant: 'icon, large' },
]
const PIC = { 1: '1-account', 2: '2-sort', 3: '3-file', 4: '4-signin', 5: '5-file', 6: '6-play', 7: '7-zoom', 8: '8-effects', 9: '9-more' }
const nop = () => {}
const at = (label) => ({ key: label, label, onClick: nop })

function Live({ n }) {
  const [sort, setSort] = useState('modified')
  const [play, setPlay] = useState('present')
  const menu = useContextMenu()
  const trig = (label, extra = {}) => ({ open, props }) => <MenuTrigger open={open} chevron {...extra} {...props}>{label}</MenuTrigger>
  switch (n) {
    case 1: return <Menu trigger={trig('Home')} head={<MenuHead avatar={<Avatar initial="K" size="md" />} label="Kolkrabbi" />}
      items={[{ ...at('Profile'), icon: 'user' }, { divider: true }, { ...at('Settings…'), icon: 'gear', kbd: '⌘,' }, { divider: true }, { ...at('Sign out'), icon: 'log-out' }]} />
    case 2: return <Dropdown fused={false} size="xs" value={sort} onChange={setSort} ariaLabel="Sort"
      options={[{ value: 'modified', label: 'Last modified' }, { value: 'created', label: 'Created' }, { value: 'name', label: 'Name' }]} />
    case 3: return (
      <div onContextMenu={(e) => menu.openAt(e, 'poster')} className="kol-ui-row rounded-[var(--kol-radius-5)] border border-[var(--kol-ui-line)] px-3 py-2">Right-click this file
        <ContextMenu menu={menu}>{() => <MenuList items={[
          { ...at('Rename'), icon: 'edit' }, { ...at('Duplicate'), icon: 'copy' },
          { key: 'move', label: 'Move to', icon: 'arrow-right', items: [{ ...at('Drafts'), checked: true }, { divider: true }, { ...at('New folder…'), checked: false }] },
          { divider: true }, { ...at('Delete'), icon: 'trash' },
        ]} />}</ContextMenu>
      </div>
    )
    case 4: return <Menu trigger={trig('Not signed in')} head={<MenuHead label="Not signed in" />} items={[{ ...at('Sign in…'), icon: 'log-in' }]} />
    case 5: return <Menu trigger={trig('Poster draft')}
      items={[{ ...at('Save'), kbd: '⌘S' }, { ...at('Save as…'), kbd: '⌘⇧S' }, { divider: true }, at('Rename…'), at('Duplicate'), { divider: true }, at('Open file…'), at('Export as file'), { divider: true }, { ...at('Files…'), kbd: '⌘O' }]} />
    case 6: return <ButtonSplit iconOnly="play" tooltip="Present" onClick={nop} onSelect={(r) => setPlay(r.value)}
      groups={[[{ label: 'Present', value: 'present', icon: 'play', check: play === 'present', shortcut: '⌥⌘⏎' }, { label: 'Preview', value: 'preview', icon: 'eye-on', check: play === 'preview', shortcut: '⇧Space' }]]} />
    case 7: return <Menu trigger={trig('63%')}
      items={[{ ...at('Zoom in'), kbd: '⌘+' }, { ...at('Zoom out'), kbd: '⌘−' }, at('Zoom to fit'), { divider: true }, at('Zoom to 50%'), { ...at('Zoom to 100%'), kbd: '⌘1' }]} />
    case 8: return <Menu trigger={({ open, props }) => <Button tone="ghost" size="sm" iconOnly="plus" aria-label="Add effect" pressed={open} {...props} />}
      items={['Layer effects', 'Shader effects', 'Vector effects', 'Generate'].map((l) => ({ key: l, label: l, icon: 'layers', items: [at(`${l}, first`)] }))
        .concat([{ ...at('Tune'), icon: 'gear', disabled: true }, { ...at('Morph'), icon: 'refresh', disabled: true }, { ...at('Line Swell'), icon: 'edit' }])} />
    case 9: return <Menu size="lg" trigger={trig('More')}
      items={[{ ...at('Folio'), icon: 'file' }, { ...at('Media'), icon: 'image' }, { divider: true }, { ...at('Settings'), icon: 'gear' }, { ...at('Help'), icon: 'help-circle' }]} />
    default: return null
  }
}

export default function MenuMap() {
  /* menus portal to the body: the theme sits on the root while this page is open */
  useEffect(() => {
    const el = document.documentElement
    const was = el.getAttribute('data-theme-variant')
    el.setAttribute('data-theme-variant', 'kolbox')
    return () => (was == null ? el.removeAttribute('data-theme-variant') : el.setAttribute('data-theme-variant', was))
  }, [])
  return (
    <div className="flex flex-col">
      {PAIRS.map((p) => (
        <Specimen key={p.n} bare title={`${p.n}. ${p.title}`} ships={`kol-component · ${p.trigger} · MenuList ${p.variant}`}
          does={[`fxr's menu on the left; the KOL trigger on the right draws the same list.`]}>
          <img src={`/fxr-menus/${PIC[p.n]}.png`} alt={`fxr: ${p.title}`} className="max-h-[480px] w-auto" />
          <Live n={p.n} />
        </Specimen>
      ))}
    </div>
  )
}
