import { useEffect, useRef, useState } from 'react'
import { HomeRail, SearchPopover, ColorPickerPopover, Input, Button } from '@kolkrabbi/kol-component'
import { IconIdentity } from '@kolkrabbi/kol-identity'
import { useThemeAction } from '@kolkrabbi/kol-shell'
import Specimen from '../Specimen.jsx'

function useSiteStyle() {
  const read = () => document.documentElement.getAttribute('data-theme-variant') || 'default'
  const [style, set] = useState(read)
  useEffect(() => {
    const mo = new MutationObserver(() => set(read()))
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme-variant'] })
    return () => mo.disconnect()
  }, [])
  return style
}

const DAY = 86400000
const FILTERS = [
  { id: 'type', label: 'Type:', hint: 'Filter by file type', groups: [[{ label: 'Design', value: 'design' }, { label: 'Motion', value: 'motion' }]] },
  { id: 'by', label: 'By:', hint: 'Filter by owner', groups: [[{ label: 'Me', value: 'me' }]] },
  { id: 'in', label: 'In:', hint: 'Filter by folder', groups: [[{ label: 'Drafts', value: 'drafts' }]] },
]
const FILES = [
  { id: 'a', name: 'Poster draft', tile: { name: 'file', color: '#0d99ff' }, folder: 'Drafts', edited: 'Edited 2 days ago' },
  { id: 'b', name: 'Type specimen', tile: { name: 'file', color: '#9747ff' }, folder: 'Type', edited: 'Edited last week' },
]
const nop = () => {}
const PLACES = ['Recents', 'Designs', 'Motion', 'Patches', 'Documents', 'Type', 'Tuner', 'Decks', 'Drafts', 'All folders', 'Trash', 'Settings']
const ICON = { Recents: 'clock', Designs: 'file', Motion: 'play', Patches: 'layers', Documents: 'file', Type: 'edit', Tuner: 'refresh', Decks: 'copy', Drafts: 'file', 'All folders': 'folder', Trash: 'trash', Settings: 'gear' }

function Search() {
  const field = useRef(null)
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const over = { getBoundingClientRect: () => { const r = field.current.getBoundingClientRect(); return new DOMRect(r.left - 8, r.top - 8, r.width, r.height) }, contains: (n) => !!field.current?.contains(n) }
  return (
    <div ref={field} className="w-[224px]" onFocus={() => setOpen(true)}>
      <Input size="md" preset="rail" iconLeft="search" placeholder="Search" aria-label="Search" type="search" value={q} onChange={(e) => setQ(e.target.value)} className="kol-search-field" />
      <SearchPopover anchor={over} open={open} onClose={() => setOpen(false)} query={q} onQueryChange={setQ} filters={FILTERS} searches={['poster']} files={FILES} />
    </div>
  )
}

function Picker() {
  const [el, setEl] = useState(null)
  const [open, setOpen] = useState(false)
  return (
    <div className="flex min-h-[440px] items-start">
      <span ref={setEl} className="inline-flex"><Button onClick={() => setOpen((o) => !o)}>Fill</Button></span>
      <ColorPickerPopover variant="panel" anchor={el} open={open} onClose={() => setOpen(false)} placement="bottom-start" color="#D65D0E" />
    </div>
  )
}

export default function FxrParts() {
  const style = useSiteStyle()
  const themeAction = useThemeAction()
  return (
    <div className="flex flex-col">
      {style !== 'kolbox' && <p className="kol-doc-body text-meta">fxr draws in Kolbox: set Style to Kolbox in Settings (⌘ + ,) to compare.</p>}
      <Specimen bare title="Home rail" ships="kol-component · HomeRail"
        does={['fxr’s Home rail on the left; KOL’s HomeRail on the right, the data as props.']}>
        <img src="/fxr-parts/home-rail.png" alt="fxr: Home rail" className="h-[900px] w-auto" />
        <div className="h-[900px]">
          <HomeRail mark={(size) => <IconIdentity name="fxr" size={size} className="kol-icon-hairline shrink-0" />}
            homeMenu={[[{ label: 'Docs', icon: 'file' }, { label: 'Settings…', icon: 'gear', shortcut: '⌘,' }]]}
            headAction={themeAction}
            items={PLACES.map((p, i) => ({ id: p, label: p, icon: ICON[p], selected: i === 0, onClick: nop }))}
            accountMenu={[[{ label: 'Sign in…', icon: 'log-in' }]]}
            recent={{ filters: FILTERS, searches: [], files: FILES }} />
        </div>
      </Specimen>
      <Specimen bare title="Search popover" ships="kol-component · SearchPopover"
        does={['A press on the field opens the panel over it: the filter chips, then Recent.']}>
        <img src="/fxr-parts/search-popover.png" alt="fxr: search popover" className="w-auto" />
        <Search />
      </Specimen>
      <Specimen bare title="Colour picker" ships="kol-component · ColorPickerPopover (panel)"
        does={['fxr’s PopoverPaint is this picker carried class for class; its Gradient, Pattern, Image and Video kinds are fxr’s own paint model and stay there.']}>
        <img src="/fxr-parts/colour-picker.png" alt="fxr: colour picker" className="w-auto" />
        <Picker />
      </Specimen>
    </div>
  )
}
