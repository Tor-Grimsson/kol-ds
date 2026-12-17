/**
 * Kbd — A key to press, drawn as a small cap.
 *
 * @param {ReactNode} children          the key
 * @param {string}    [icon]            an icon in place of the key, or before it
 * @param {'sm'|'md'} [size='md']       16 or 20 high
 * @param {boolean}   [onAccent=false]  the look for a key on the accent color
 * @param {string}    [className]       extra classes
 */
import { Fragment } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'

const SIZE = {
  sm: 'kol-kbd-sm',
  md: 'kol-kbd-md',
}
const GLYPH = { sm: 10, md: 12 }

export default function Kbd({ size = 'md', icon, variant, onAccent = false, className = '', children, ...rest }) {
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

const keysOf = (s) => {
  const m = String(s).match(/^[⌘⇧⌥⌃]*/)[0]
  const rest = String(s).slice(m.length)
  return [...m, ...(rest ? [rest] : [])]
}
const chordsOf = (s) => String(s).length > 1 && String(s).includes('+') ? String(s).split('+').map((k) => k.trim()) : null

const KEY_ICON = { '⌘': 'command', '↵': 'corner-down-left' }

/**
 * KbdKeys — A whole shortcut, one cap for each key.
 *
 * @param {string}    keys              the whole shortcut, such as `⌘⇧S`, or keys pressed together with a `+`, such as `Ctrl+B`
 * @param {'sm'|'md'} [size='md']       16 or 20 high
 * @param {boolean}   [onAccent=false]  the look for keys on the accent color
 * @param {string}    [className]       extra classes
 */
export function KbdKeys({ keys, size, onAccent, className = '' }) {
  return (
    <span aria-hidden className={`inline-flex shrink-0 items-center gap-1 ${className}`} data-keys={keys}>
      {chordsOf(keys)
        ? chordsOf(keys).map((k, i) => (
          <Fragment key={i}>
            {i > 0 && <span>+</span>}
            <Kbd size={size} onAccent={onAccent}>{k}</Kbd>
          </Fragment>
        ))
        : keysOf(keys).map((k, i) => (
          KEY_ICON[k]
            ? <Kbd key={i} size={size} onAccent={onAccent} icon={KEY_ICON[k]} />
            : <Kbd key={i} size={size} onAccent={onAccent}>{k}</Kbd>
        ))}
    </span>
  )
}
