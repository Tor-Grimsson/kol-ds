import { useMemo, useState } from 'react'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import ColorSwatch from '../molecules/ColorSwatch.jsx'
import Dropdown from '../molecules/Dropdown.jsx'
import SwatchGrid from '../molecules/SwatchGrid.jsx'
import WindowPane from './WindowPane.jsx'
import { resolveCssVar } from '../hooks/cssVar.js'

/* taxonomy-ok: organism — composes WindowPane, Dropdown, ColorSwatch chips, SwatchGrid and Input */
/**
 * WindowSwatches — the editor's Swatches window beside its left rail, from kol-fxr's
 * `editor/shell/windows/WindowSwatches.jsx` (kol-ds-ui plan-2026-12-09-fxr-forks-home 3.16): Recent, the palette picker
 * (AC, Standard, Custom) with Add swatch (the colour in front into Custom, then Custom shown) and the four fixed chips
 * (None, Black, Grey, White), the grid, the hint while Custom is empty, Search. AC reads the KOL ramps live from the CSS
 * tokens; Standard is a fixed 48. The recent and custom lists are the host's (kol-fxr keeps them in its store).
 *
 * @param {string}   value  the colour in front (`#RRGGBB`), or null
 * @param {string[]} recent  the last picks, newest first
 * @param {string[]} custom  the Custom palette
 * @param {Function} onPick  (hex as the swatch has it, or null for None)
 * @param {Function} onAdd  (hex): the colour in front into Custom
 * @param {Function} onClose
 */
const FG_STOPS = ['01', '02', '04', '08', '12', '16', '24', '32', '40', '48', '64', '80', '88', '96']
const GREY_STOPS = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900']
const RED_STOPS = ['100', '200', '300', '400', '500']
const CREAM_STOPS = ['100', '200', '300', '400', '500']
const STANDARD_SWATCHES = [
  '#000000', '#262626', '#525252', '#737373', '#A3A3A3', '#D4D4D4', '#E5E5E5', '#FFFFFF',
  '#7F1D1D', '#B91C1C', '#DC2626', '#EF4444', '#F87171', '#FCA5A5', '#FECACA', '#FEE2E2',
  '#78350F', '#B45309', '#D97706', '#F59E0B', '#FBBF24', '#FCD34D', '#FDE68A', '#FEF3C7',
  '#14532D', '#15803D', '#16A34A', '#22C55E', '#4ADE80', '#86EFAC', '#BBF7D0', '#DCFCE7',
  '#1E3A8A', '#1D4ED8', '#2563EB', '#3B82F6', '#60A5FA', '#93C5FD', '#BFDBFE', '#DBEAFE',
  '#581C87', '#7E22CE', '#9333EA', '#A855F7', '#C084FC', '#D8B4FE', '#E9D5FF', '#F3E8FF',
]
const PALETTES = [{ value: 'ac', label: 'AC' }, { value: 'standard', label: 'Standard' }, { value: 'custom', label: 'Custom' }]
const FIXED = [{ hex: null, name: 'None' }, { hex: '#000000', name: 'Black' }, { hex: '#808080', name: 'Grey' }, { hex: '#FFFFFF', name: 'White' }]

/* a 16 chip: ColorSwatch, a color, or None as the unset mark */
const Chip = ({ hex, name, onClick }) => (
  <ColorSwatch size={16} hex={hex ?? undefined} showTransparent={!hex} title={name} aria-label={name} onClick={onClick} data-swatch-fixed={name} />
)

export default function WindowSwatches({ value, recent = [], custom = [], onPick, onAdd, onClose }) {
  const [palette, setPalette] = useState('ac')
  const [query, setQuery] = useState('')

  const swatches = useMemo(() => {
    if (palette === 'ac') {
      const bank = (stops, v, label) => stops.map((st) => ({ hex: resolveCssVar(v(st)), name: `${label} ${st}` }))
      return [
        ...bank(FG_STOPS, (st) => `--kol-fg-${st}`, 'fg'),
        ...bank(RED_STOPS, (st) => `--kol-color-red-${st}`, 'red'),
        ...bank(CREAM_STOPS, (st) => `--kol-color-cream-${st}`, 'cream'),
        ...bank(GREY_STOPS, (st) => `--grey-${st}`, 'grey'),
        { hex: '#FFFFFF', name: 'white' }, { hex: '#000000', name: 'black' },
      ].filter((x) => x.hex && x.hex.startsWith('#'))
    }
    if (palette === 'custom') return custom.map((hex) => ({ hex, name: hex }))
    return STANDARD_SWATCHES.map((hex) => ({ hex, name: hex }))
  }, [palette, custom])

  const q = query.trim().toLowerCase()
  const shown = q ? swatches.filter((x) => x.name.toLowerCase().includes(q) || x.hex.toLowerCase().includes(q)) : swatches
  const pick = (hex) => onPick?.(hex)

  return (
    <WindowPane title="Swatches" name="swatches" onClose={onClose}>
      <div className="flex items-center gap-2">
        <span className="shrink-0 text-[11px] leading-[15px] text-oq-64">Recent</span>
        <div className="flex h-5 min-w-0 flex-1 items-center gap-1 rounded-[var(--kol-radius-2)] bg-ui-field px-0.5" data-swatch-recent>
          {recent.map((hex) => <Chip key={hex} hex={hex} name={hex} onClick={() => pick(hex)} />)}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Dropdown variant="kolbox" ariaLabel="Palette" options={PALETTES} value={palette} onChange={setPalette} className="min-w-0 flex-1" />
        <span className={value ? 'contents' : 'invisible pointer-events-none'}>
          <Button variant="kolbox" iconOnly="plus" aria-label="Add swatch" onClick={() => { if (value) { onAdd?.(value); setPalette('custom') } }}/>
        </span>
        {FIXED.map((f) => <Chip key={f.name} hex={f.hex} name={f.name} onClick={() => pick(f.hex)} />)}
      </div>
      <SwatchGrid colors={[...new Set(shown.map((x) => x.hex))]} value={value?.toUpperCase()} onChange={pick} />
      {palette === 'custom' && custom.length === 0 && <span className="text-[11px] leading-[15px] text-oq-64">Add the current colour with +</span>}
      <Input variant="kolbox" size="md" iconLeft="search" type="search" aria-label="Search" placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)}/>
    </WindowPane>
  )
}
