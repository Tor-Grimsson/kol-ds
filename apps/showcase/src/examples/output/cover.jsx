import { Output } from '@kolkrabbi/kol-component'

export const title = 'Cover'
export const text = 'A picture that fills its box, whatever the shape. `children` lie over it.'

export default function Example() {
  return <Output className="w-80" src="/samples/photos/tt-04.jpg" alt="The mole at low tide" fit="cover" aspect="16 / 9" radius={8} line />
}
