import { TypefaceStyleSection } from '@kolkrabbi/kol-foundry'

export const stage = 'full'

/* Special Gothic ships with the theme as one variable face, weight 400 to 700,
 * with no italic, so hasWeight gives a real weight ramp in the style cards — hover a card to flip the sticky
 * inverted preview panel into that style. */
const TYPEFACE = {
  fontFamily: '"Special Gothic", system-ui, sans-serif',
  badgeText: 'Special Gothic',
  styles: {
    hasWeight: true,
    hasWidth: false,
    hasItalic: false,
    weights: [
      { label: 'Regular', weight: 400, isDefault: true },
      { label: 'Medium', weight: 500 },
      { label: 'SemiBold', weight: 600 },
      { label: 'Bold', weight: 700 },
    ],
  },
}

export default function TypefaceStyleSectionPreview() {
  return <TypefaceStyleSection typeface={TYPEFACE} />
}
