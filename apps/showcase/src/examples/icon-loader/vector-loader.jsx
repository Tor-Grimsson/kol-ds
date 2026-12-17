import { VectorLoader } from '@kolkrabbi/kol-component'
import logomark from '@kolkrabbi/kol-identity/svg/kolkrabbi/kolkrabbi-logomark.svg?url'

export const title = 'VectorLoader'
export const text = 'Draws an SVG file that is not one of your icons, such as a logo, in the color of the text.'

export default function IconLoaderVectorLoader() {
  return <VectorLoader src={logomark} size={48} />
}
