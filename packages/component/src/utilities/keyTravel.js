/* KEYBOARD TRAVEL, NOT A MODIFIER (plan-2026-12-08-default-on-roles 12.5). The browser turns `:focus-visible` on for the
 * focused part at ANY key, a bare Shift included, so a tile picked by pointer drew its ring the moment Shift went down
 * for a range pick. The root carries `data-kol-keys` from a key that is not a modifier alone until the next pointer
 * press; a ring that must mean travel reads `:root[data-kol-keys] …:focus-visible`. Imported for its effect, once. */
const ALONE = new Set(['Shift', 'Control', 'Alt', 'Meta', 'CapsLock', 'Fn'])
if (typeof document !== 'undefined' && !document.documentElement.dataset.kolKeysWatch) {
  const root = document.documentElement
  root.dataset.kolKeysWatch = ''
  document.addEventListener('keydown', (e) => { if (!ALONE.has(e.key)) root.dataset.kolKeys = '' }, true)
  document.addEventListener('pointerdown', () => { delete root.dataset.kolKeys }, true)
}
