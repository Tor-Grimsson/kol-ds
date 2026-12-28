import { ShortcutsOverlay } from '@kolkrabbi/kol-component'
import { keySections } from './core/keymap.js'

/**
 * DatabaseHelp: A window with every key.
 *
 * @param {boolean}  open     shows it
 * @param {Function} onClose  closes it
 */
export function DatabaseHelp({ open, onClose }) {
  return open ? <ShortcutsOverlay variant="search" title="Help" shortcuts={keySections()} onClose={onClose} /> : null
}
