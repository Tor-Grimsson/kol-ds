import { TypefaceAlphabet } from '@kolkrabbi/kol-foundry'

export const stage = 'full'

/* the specimen alphabet trimmed to what fits on one line — binary-searched
 * against the container, re-measured on resize; the typeface row's footer */
export default function TypefaceAlphabetPreview() {
  return (
    <div className="flex w-full flex-col gap-6">
      <TypefaceAlphabet fontFamily="'Special Gothic', sans-serif" />
      <div className="w-1/2">
        <TypefaceAlphabet fontFamily="'Special Gothic Tight', sans-serif" />
      </div>
    </div>
  )
}
