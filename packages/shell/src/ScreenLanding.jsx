import { useEffect, useRef, useState } from 'react'
import { ButtonSplit, ToolRailSlot } from '@kolkrabbi/kol-component'
import MobileScreen from './MobileScreen.jsx'
import AppCarousel from './AppCarousel.jsx'

/* taxonomy-ok: organism — a whole screen, the carousel and its four corners */

/* the ground: the panel's neutral grey washed 45% with black, so the cards stand off it; neutral, never the theme's
   green-cast ground */
const GROUND = 'bg-[color-mix(in_srgb,black_45%,var(--kol-surface-secondary))]!'

/**
 * ScreenLanding — The landing. kol-fxr's ScreenLanding (plan 63 8.1; lifted 2026-12-09, plan-2026-12-08-ds-owns-the-ui
 * 3.2): a row of cards alone on the ground (AppCarousel), no title, no tab bar and no rail; a card opens what it shows.
 * Round it: the mark top left (it opens the app's main menu), the two arrows bottom left, where the row is bottom right in
 * mono (the last part in the ink), and top right the split button: its main half opens the centre card (Enter does too),
 * its arrow the menu of what the row holds. All three controls are one size, the split button's: 32 high tiles. Escape
 * leaves (`onLeave`); the arrow keys step. `desk`: over the whole window, not a phone screen.
 *
 * @param {Array}    items       the cards (AppCarousel's `items`); every one is drawn
 * @param {Function} [onOpen]    a card with no `run` (AppCarousel's)
 * @param {Array}    [groups]    the split button's menu (ButtonSplit `groups`), the pick `run`
 * @param {Array}    [crumb]     where the row is, before the centre card's label: `['Apps']`, `['Labs', 'Group']`
 * @param {Function} [menu]      `({ anchor, open, onClose }) => node`, the app's main menu under the mark
 * @param {Function} [onLeave]   Escape
 * @param {string}   [rowKey]    a new key starts the row on its first card (a new pick)
 * @param {boolean}  [desk=false]
 */
export default function ScreenLanding({ items = [], onOpen, groups = [], crumb = [], menu, onLeave, rowKey, desk = false }) {
  const api = useRef(null)
  const mark = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [centre, setCentre] = useState(null)
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest?.('input, textarea, [contenteditable], [role="menu"], [role="listbox"]')) return
      if (e.key === 'Escape') { e.preventDefault(); onLeave?.() }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); api.current?.step(-1) }
      else if (e.key === 'ArrowRight') { e.preventDefault(); api.current?.step(1) }
      else if (e.key === 'Enter' && !e.target.closest?.('button, a')) { e.preventDefault(); api.current?.open() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onLeave])
  const around = (
    <>
      <div className="absolute top-5 left-5 z-20" data-landing-mark>
        <ToolRailSlot ref={mark} variant="action" filled iconSize={18} icon="wave" label="Main menu" active={menuOpen} aria-haspopup="menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((o) => !o)} />
        {menu?.({ anchor: mark, open: menuOpen, onClose: () => setMenuOpen(false) })}
      </div>
      <div className="absolute bottom-5 left-5 z-20 flex gap-px" data-landing-arrows>
        <ToolRailSlot variant="action" filled icon="chevron-left" iconSize={12} label="Previous" join="right" onClick={() => api.current?.step(-1)} />
        <ToolRailSlot variant="action" filled icon="chevron-right" iconSize={12} label="Next" join="left" onClick={() => api.current?.step(1)} />
      </div>
      <div className="absolute right-5 bottom-5 z-20 flex h-8 max-w-[60vw] items-center gap-2 font-mono text-[11px] leading-4 whitespace-nowrap text-oq-64 antialiased" data-landing-crumb>
        {[...crumb, centre].filter(Boolean).map((part, i, all) => (
          <span key={i} className="flex min-w-0 items-center gap-2">
            {i > 0 && <span aria-hidden>/</span>}
            <span className={`truncate ${i === all.length - 1 ? 'text-surface-on-primary' : ''}`}>{part}</span>
          </span>
        ))}
      </div>
      <div className="absolute top-5 right-5 z-20" data-landing-pick>
        <ButtonSplit variant="action" filled iconOnly="play" aria-label="Open" tooltip="Open" onClick={() => api.current?.open()} menuLabel="Show" onSelect={(r) => r.run?.()} groups={groups} />
      </div>
    </>
  )
  const row = <AppCarousel key={rowKey} large desk={desk} items={items} onOpen={onOpen} api={api} onCentre={(it) => setCentre(it?.label ?? null)} />
  if (desk) return (
    <div className={`fixed inset-0 z-40 flex items-center font-[family-name:var(--kol-font-family-sans)] text-surface-on-primary ${GROUND}`} data-screen="landing">
      {around}{row}
    </div>
  )
  return (
    <MobileScreen className={GROUND} data-screen="landing">
      <div className="absolute inset-0 flex items-center">{row}</div>
      {around}
    </MobileScreen>
  )
}
