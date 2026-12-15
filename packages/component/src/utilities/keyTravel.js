const ALONE = new Set(['Shift', 'Control', 'Alt', 'Meta', 'CapsLock', 'Fn'])
if (typeof document !== 'undefined' && !document.documentElement.dataset.kolKeysWatch) {
  const root = document.documentElement
  root.dataset.kolKeysWatch = ''
  document.addEventListener('keydown', (e) => { if (!ALONE.has(e.key)) root.dataset.kolKeys = '' }, true)
  document.addEventListener('pointerdown', () => { delete root.dataset.kolKeys }, true)
}
