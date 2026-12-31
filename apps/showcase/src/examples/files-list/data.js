const ago = (hours) => Date.now() - hours * 36e5

export const FILES = [
  { id: 'harbour', name: 'Harbour', modified: ago(2), created: ago(24 * 9), active: ago(1), size: '1.2 MB', modules: 6 },
  { id: 'lighthouse', name: 'Lighthouse', modified: ago(26), created: ago(24 * 40), size: '640 KB', modules: 14, starred: true },
  { id: 'tide-table', name: 'Tide table', modified: ago(24 * 6), created: ago(24 * 80), active: ago(24 * 6), size: '88 KB' },
]
