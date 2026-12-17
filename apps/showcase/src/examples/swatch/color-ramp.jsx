import { ColorRamp } from '@kolkrabbi/kol-component'

export const title = 'ColorRamp'
export const text = 'One row of a colour scale, each chip with its name and value.'

export default function SwatchColorRamp() {
  return (
    <div className="w-full">
      <ColorRamp label="Clay" anchor="300"
        colors={[['100', '#E9C3B6'], ['200', '#D58C75'], ['300', '#AD5038'], ['400', '#7C3826'], ['500', '#4A2016']]} />
    </div>
  )
}
