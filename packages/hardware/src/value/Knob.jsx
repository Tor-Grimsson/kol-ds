import ControlKnob from './ControlKnob.jsx'

let warned = false

/**
 * Knob — The old name of ControlKnob, with the same props.
 *
 * @deprecated 2026-12-20 → ControlKnob
 */
export default function Knob(props) {
  if (import.meta.env?.DEV && !warned) { warned = true; console.warn('Knob is now ControlKnob, with the same props') }
  return <ControlKnob {...props} />
}
