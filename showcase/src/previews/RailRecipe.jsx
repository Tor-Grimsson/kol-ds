import { RailRecipe } from '@kolkrabbi/kol-component'

/* The type lab's Code rail (kol-fxr's, plan-2026-12-09-fxr-forks-home 3.10): a letter's recipe; type in it to see the
   draft's header and foot */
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
