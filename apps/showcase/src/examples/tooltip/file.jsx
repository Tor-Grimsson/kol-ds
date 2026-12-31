import { useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { Tooltip } from '@kolkrabbi/kol-component'

export const title = 'On a label'
export const text = '`asChild` hangs the tip on its one child with no wrapper round it. Here that is a `label` that holds a file input: press the board to choose a logo.'

export default function Example() {
  const [logo, setLogo] = useState(null)
  const choose = (e) => {
    const file = e.target.files[0]
    if (file) setLogo(URL.createObjectURL(file))
    e.target.value = ''
  }
  return (
    <Tooltip asChild label="Choose a logo: an SVG or a black and white image">
      <label className="relative flex size-48 cursor-pointer items-center justify-center rounded-(--kol-radius-8) bg-ui-field p-6">
        {logo ? <img src={logo} alt="The chosen logo" className="size-full object-contain" /> : <IconLoader name="image" size={24} className="text-oq-48" />}
        <input type="file" accept="image/*,.svg" aria-label="Choose a logo: an SVG or a black and white image" className="sr-only" onChange={choose} />
      </label>
    </Tooltip>
  )
}
