import { RailRecipe } from '@kolkrabbi/kol-component'

export const frame = 500

export const stage = 'md'
const RECIPE = `glyph("h", {
  units: 1000,
  advance: 443,
  sidebearings: [40, 38],
  pen: { weight: 62, contrast: 0.74 },
  width: 0.81,
  slant: 0
});`

export default function RailRecipePreview() {
  return <div className="flex h-[420px] w-[448px]"><RailRecipe name="h" recipe={RECIPE} /></div>
}
