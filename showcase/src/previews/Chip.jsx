import { Chip, IconFrame } from '@kolkrabbi/kol-component'

export const stage = 'hug'

export default function ChipPreview() {
  return <Chip leading={<IconFrame name="search" size="sm" />} title="Inter" meta="Regular" />
}

export function examples() {
  return <Chip leading={<span className="font-[family-name:var(--kol-font-family-sans)] text-[20px] text-auto">Aa</span>} title="Inter" meta="Bold" />
}
