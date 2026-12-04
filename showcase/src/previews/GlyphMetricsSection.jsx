import { GlyphMetricsSection } from '@kolkrabbi/kol-foundry'

export const stage = 'full'

/* Real font I/O: the section fetches the served static TTF, injects the face,
 * and (opentype.js is installed in the showcase) draws the baseline / x-height /
 * cap / ascender / descender overlay from the font's own OS/2 + hhea tables.
 * Special Gothic has no italic, so the Roman/Italic dropdown is off. */
export default function GlyphMetricsSectionPreview() {
  return (
    <GlyphMetricsSection
      fontFamily='"Special Gothic", system-ui, sans-serif'
      fontUrlRoman="/fonts/special-gothic/SpecialGothic-Regular.ttf"
      fontStyle="normal"
      badgeText="Special Gothic"
      showDropdown={false}
    />
  )
}
