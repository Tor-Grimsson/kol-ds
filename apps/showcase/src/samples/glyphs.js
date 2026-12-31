/** A few made-up glyphs for the type parts: each outline is SVG path data in font units, y up. */
export const PARAMS = { ascender: 800, descender: -200, capHeight: 700 }

const glyph = (char, name, advance, d) => ({ char, c: char, name, advance, d, category: 'Letter', ink: true, kind: 'outline' })

export const GLYPHS = [
  glyph('E', 'E', 560, 'M80 0V700H500V600H190V410H460V310H190V100H500V0Z'),
  glyph('F', 'F', 520, 'M80 0V700H480V600H190V400H440V300H190V0Z'),
  glyph('H', 'H', 700, 'M80 0V700H190V410H510V700H620V0H510V310H190V0Z'),
  glyph('I', 'I', 270, 'M80 0V700H190V0Z'),
  glyph('L', 'L', 500, 'M80 0V700H190V100H460V0Z'),
  glyph('T', 'T', 580, 'M235 0V600H30V700H550V600H345V0Z'),
  glyph('U', 'U', 680, 'M80 700V200Q80 0 340 0Q600 0 600 200V700H490V200Q490 100 340 100Q190 100 190 200V700Z'),
  { ...glyph(' ', 'space', 260, ''), category: 'Separator', ink: false },
]

export const TILES = Object.fromEntries(GLYPHS.map((g) => [g.char, g]))
