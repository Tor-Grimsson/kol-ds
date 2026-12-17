import { SwatchCaption } from '@kolkrabbi/kol-component'

export const stage = 'md'

export const layouts = ['inline', 'stacked']

export default function SwatchCaptionPreview({ layout = 'stacked' }) {
  return (
    <div className="flex w-48 flex-col items-start gap-1.5">
      <SwatchCaption name="Yellow" value="#FFE32E" meta="--kol-palette-yellow" layout={layout} />
    </div>
  )
}
