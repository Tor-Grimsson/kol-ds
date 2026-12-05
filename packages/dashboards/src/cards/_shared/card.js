/* the card ground (float-everything W7, 2026-11-04; was `_shared/card.js` until the float fold, 2026-12-04): the classes
 * every card wears, from the exploration's own values — a 20 round (`--kol-app-menu-r`) on the secondary surface, Inter
 * through the kol-app-* roles, no rim (W0.4: the exploration's 7% white edge stays out). `WELL` is the sunken pill / field
 * ground inside a card (`--kol-app-well`); `PRESS` the pressable card's hover lift (fg-08, W0.7) and the 2px focus ring (W0.2). */
export const SHEET = 'bg-surface-secondary rounded-[var(--kol-app-menu-r)] min-w-0'
export const WELL = { background: 'var(--kol-app-well)' }
export const PRESS = 'transition-colors hover:bg-fg-08 focus-visible:outline-none focus-visible:shadow-[var(--kol-app-focus)]'
