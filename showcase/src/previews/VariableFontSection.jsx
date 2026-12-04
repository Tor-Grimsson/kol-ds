import { VariableFontSection } from '@kolkrabbi/kol-foundry'

export const stage = 'full'

/* Auto-oscillates the weight (reduced-motion aware); grabbing the slider pauses
 * it. Applied as CSS font-weight, so it steps through the family's real weights. */
export default function VariableFontSectionPreview() {
  return (
    <VariableFontSection
      fontFamily='"Special Gothic", system-ui, sans-serif'
      badgeText="Variable axis"
      text="Kolkrabbi"
      minWeight={400}
      maxWeight={700}
    />
  )
}
