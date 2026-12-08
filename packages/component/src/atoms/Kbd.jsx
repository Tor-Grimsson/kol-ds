/**
 * Kbd — A key cap for a shortcut. a key cap: one key or chord (↵, ⌘K, Esc) shown as an affordance.
 * Replaces the two hand-rolled <kbd> chips (SearchInput's shortcut hint and
 * the search modal footer) that had drifted apart (2026-09-30). A plate, so it
 * takes oq — never fg (icons-use-oq law).
 *
 * aria-hidden by default: a cap is a hint beside a label, not the label.
 *
 * @param {'sm'|'md'} size  sm = inside a control (16px, helper-10) ·
 *                          md = beside helper-12 text (20px)
 * @param {string}    icon  kol-icons name drawn before the children — a key
 *                          with a symbol (↵ `corner-down-left`, ⌘ `command`)
 *                          is a GLYPH, never a typed character in the mono face.
 *                          It follows the cap: 10 in `sm`, 12 in `md` (2026-10-02 —
 *                          it was 12 in both, so in the small ⌘K cap the ⌘ outgrew the K)
 * ONE CAP, ITS LOOK THE THEME'S (plan-2026-11-29-one-set-fold W2): the plate, the ink, the gap, the type and the glyph's
 *                          line are `--kol-kbd-*` (kol-theme kol-components-atoms.css); the default theme leaves them
 *                          unset, `data-theme-variant="kolbox"` sets kolbox's (its canvas plate, mono 10 / 14 and 11 / 16,
 *                          no gap, a 1px glyph line).
 * @param {'default'|'kolbox'} variant  `kolbox` is accepted and does nothing (its branch is in `_tmp/2026-11-29-one-set-fold/`).
 * @param {boolean}   onAccent  on a lit accent row the cap takes the on-accent ink over a 15% wash of it.
 *
 * KbdKeys (a member of Kbd): a drawn shortcut ('⌘⇧S') split into one cap per key, each modifier its own and the rest
 * one key; ⌘ is the `command` glyph. `keys`, `size`, `onAccent`, `variant`, `className`.
 */
import { IconLoader } from '@kolkrabbi/kol-icons'

/* the box per size; the plate, ink, gap and type in the theme rule (`.kol-kbd`, `.kol-kbd-sm`, `.kol-kbd-md`) */
const SIZE = {
  /* its height, least width and padding in the size class (h-4 min-w-4 px-1, h-5 min-w-5 px-1.5), so a theme reaches them */
  sm: 'kol-kbd-sm',
  md: 'kol-kbd-md',
}
const GLYPH = { sm: 10, md: 12 }

/* `variant` is read by nobody: the old `kolbox` is accepted and does nothing (W2, on the retirement ledger) */
export default function Kbd({ size = 'md', icon, variant, onAccent = false, className = '', children, accent, ...rest }) {
  if (accent === 'secondary') rest['data-accent'] = accent
  return (
    <kbd
      aria-hidden="true"
      className={`kol-kbd ${SIZE[size] ?? SIZE.md}${onAccent ? ' kol-kbd--on-accent' : ''} inline-flex items-center justify-center shrink-0 ${className}`.trim()}
      {...rest}
    >
      {icon && <IconLoader name={icon} size={GLYPH[size] ?? GLYPH.md} className="kol-kbd-icon shrink-0" />}
      {children}
    </kbd>
  )
}

/* '⌘⇧S' → ['⌘', '⇧', 'S'] */
const keysOf = (s) => {
  const m = String(s).match(/^[⌘⇧⌥⌃]*/)[0]
  const rest = String(s).slice(m.length)
  return [...m, ...(rest ? [rest] : [])]
}

/* the keys the icon set draws; ⇧ ⌥ ⌃ have no glyph in it and stay a character in their own cap */
const KEY_ICON = { '⌘': 'command', '↵': 'corner-down-left' }

export function KbdKeys({ keys, size, onAccent, variant, className = '' }) {
  return (
    <span aria-hidden className={`inline-flex shrink-0 items-center gap-0.5 ${className}`} data-keys={keys}>
      {keysOf(keys).map((k, i) => (
        KEY_ICON[k]
          ? <Kbd key={i} size={size} onAccent={onAccent} icon={KEY_ICON[k]} />
          : <Kbd key={i} size={size} onAccent={onAccent}>{k}</Kbd>
      ))}
    </span>
  )
}
