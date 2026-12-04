import { FoundryCharacterSets } from '@kolkrabbi/kol-foundry'

export const stage = 'full'

/* Glyph categories collapsed under a fade with a "Show All Glyphs" reveal. */
export default function FoundryCharacterSetsPreview() {
  return (
    <FoundryCharacterSets fontFamily='"Special Gothic", system-ui, sans-serif' />
  )
}
