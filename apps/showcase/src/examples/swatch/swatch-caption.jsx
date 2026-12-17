import { Swatch, SwatchCaption } from '@kolkrabbi/kol-component'

export const title = 'SwatchCaption'
export const text = 'Only the words under a swatch, for a swatch you lay out yourself.'

export default function SwatchSwatchCaption() {
  return (
    <div className="flex items-start gap-6">
      <div className="flex w-24 flex-col gap-2">
        <Swatch size="fill" hex="#49A0A2" />
        <SwatchCaption name="Teal" value="#49A0A2" />
      </div>
      <div className="flex w-24 flex-col gap-2">
        <Swatch size="fill" hex="#F2C14E" />
        <SwatchCaption name="Yellow" value="#F2C14E" meta="--accent" />
      </div>
    </div>
  )
}
