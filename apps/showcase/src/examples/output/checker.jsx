import { Output } from '@kolkrabbi/kol-component'
import { diamond, frameEngine } from '../../samples/windows.jsx'

export const title = 'Checker'
export const text = 'The ground for a picture with clear areas. `inset` keeps the picture off the edge, and `note` takes the place of the dot.'

const SRC = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(frameEngine.frameSvg(diamond, { ...frameEngine.FRAME_START, foreground: '#f2c14e', transparent: true }))}`

export default function Example() {
  return <Output className="w-56" title="Preview" note="1 of 4" ground="checker" inset src={SRC} alt="Diamond" caption="4 files in one .zip" size="1080 × 1080 px" />
}
