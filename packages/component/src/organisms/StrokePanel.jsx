import Stroke from './Stroke.jsx'

export { ENDS, JOINS } from './Stroke.jsx'

/** StrokePanel — Stroke's pen nib by its old name. */
export default function StrokePanel(props) {
  return <Stroke variant="nib" {...props} />
}
