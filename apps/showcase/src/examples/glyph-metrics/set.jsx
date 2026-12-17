import GlyphMetrics from '@kolkrabbi/kol-component/molecules/GlyphMetrics'

export const title = 'Your own set'
export const text = 'Give `glyphs` the characters to pick from, and a style and weight to measure.'
export const height = 384

export default function GlyphMetricsSet() {
  return <GlyphMetrics fontFamily="TG Rot" fontStyle="italic" fontWeight={700} glyphs="ÁÐÉÍÓÚÝÞÆÖáðéíóúýþæö" initialGlyph="Þ" />
}
