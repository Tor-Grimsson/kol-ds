import { useState } from 'react'
import { SwatchGrid } from '@kolkrabbi/kol-component'

export const title = 'SwatchGrid'
export const text = 'Pick one colour from a grid. The corners follow `size`: 4 up to 24, 6 at 32.'

const COLORS = ['#282828', '#3C3836', '#504945', '#665C54', '#CC241D', '#D65D0E', '#D79921', '#98971A',
  '#689D6A', '#458588', '#B16286', '#A89984', '#FB4934', '#FABD2F', '#83A598', '#EBDBB2']

export default function Example() {
  const [value, setValue] = useState('#D65D0E')
  return <SwatchGrid colors={COLORS} value={value} onChange={setValue} className="w-52" />
}
