/** A made-up deck and the few things DeckSections asks of an engine. */
const GREYS = { 'var(--grey-20)': '#333333', 'var(--grey-50)': '#808080', 'var(--grey-80)': '#CCCCCC' }

export const DECK = { fonts: { sans: 'sans', mono: 'mono' }, colors: ['#1F3A5F', '#F2C14E', '#F7F4EC'] }

export const DOC = {
  bg: JSON.stringify({ kind: 'solid', colors: ['#1F3A5F'] }),
  layers: [{ id: 'title', type: 'text', font: 'sans', size: 96, weight: 600, tracking: '0em', lineHeight: 1.1, align: 'left', color: '#F7F4EC' }],
}

export const engine = {
  GREYS,
  BLACK: '#000000',
  FONT_OPTIONS: [{ value: 'sans', label: 'Sans' }, { value: 'mono', label: 'Mono' }],
  resolveColor: (c) => GREYS[c] ?? (c === 'var(--kol-color-white)' ? '#FFFFFF' : c),
  fontsOf: (deck) => deck.fonts,
  deckColors: (deck) => deck.colors,
  bgOf: (bg) => JSON.parse(bg),
  bgString: (bg) => JSON.stringify(bg),
  colorsOf: (layers) => [...new Set(layers.map((l) => l.color).filter(Boolean))],
  recolorLayers: (doc, ids, from, to) => ({ ...doc, layers: doc.layers.map((l) => (ids.includes(l.id) && l.color === from ? { ...l, color: to } : l)) }),
}
