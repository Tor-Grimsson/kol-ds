import { Figure } from '@kolkrabbi/kol-component'

export const title = 'Its own shape'
export const text = 'With `aspect=""` the content sets the height.'
export const height = 480

export default function FigureNatural() {
  return (
    <Figure className="w-full max-w-48" aspect="" caption="A portrait, uncropped.">
      <img src="/samples/photos/tt-06.jpg" alt="" className="block w-full" />
    </Figure>
  )
}
