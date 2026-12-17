import Bezier from './Bezier.jsx'

/**
 * BezierPathEditor — The old name of Bezier. It draws a Bezier, square unless `aspect` is set.
 *
 * @param {number} [aspect=1]  the box's width over its height
 */
export default function BezierPathEditor({ aspect = 1, ...props }) {
  return <Bezier aspect={aspect} {...props} />
}
