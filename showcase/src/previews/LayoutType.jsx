import { LayoutType, DEFAULT_TYPE_LAB } from '@kolkrabbi/kol-styleguide'

export const stage = 'full'

/* the styles board on the lab's default value, in KOL's own faces (the scale view pins its rail to the page edge, so
 * the preview shows the styles) */
const FACES = {
  display: { family: 'var(--kol-font-family-sans-narrow)', label: 'TG Rot Narrow' },
  heading: { family: 'var(--kol-font-family-sans-compact)', label: 'TG Rot Compact' },
  text: { family: 'var(--kol-font-family-sans)', label: 'Inter' },
  mono: { family: 'var(--kol-font-family-mono)', label: 'JetBrains Mono' },
}

export default function Preview() {
  return <LayoutType view="styles" type={DEFAULT_TYPE_LAB} faces={FACES} />
}
