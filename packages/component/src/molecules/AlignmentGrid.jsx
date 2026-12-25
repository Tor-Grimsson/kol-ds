import ButtonGroup from './ButtonGroup.jsx'
import FieldPair from './FieldPair.jsx'

const ALIGN_BUTTONS = [
  { axis: 'h', mode: 'start',  icon: 'align-horizontal-left-solid',   title: 'Align left' },
  { axis: 'h', mode: 'center', icon: 'align-horizontal-center-solid', title: 'Align horizontal center' },
  { axis: 'h', mode: 'end',    icon: 'align-horizontal-right-solid',  title: 'Align right' },
  { axis: 'v', mode: 'start',  icon: 'align-vertical-top-solid',      title: 'Align top' },
  { axis: 'v', mode: 'center', icon: 'align-vertical-center-solid',   title: 'Align vertical center' },
  { axis: 'v', mode: 'end',    icon: 'align-vertical-bottom-solid',   title: 'Align bottom' },
]

/**
 * AlignmentGrid — Align the selection on both axes. Align the selection left, centre or right, and top, middle or bottom.
 *
 * Two joined strips of icon buttons, one per axis. A press is an action, so no button stays on.
 *
 * @param {(axis: 'h'|'v', mode: 'start'|'center'|'end') => void} onAlign  called with the axis and the side pressed
 * @param {Array} [items]  `[{ axis, mode, icon, title }]`, three per axis; the default is the six aligns
 * @param {'stacked'|'strips'} [layout='stacked']  `stacked` puts the X strip over the Y strip, `strips` sets them side by side
 * @param {boolean} [disabled=false]  every button is off
 * @param {string} [className]  on the wrapper
 * @param {ReactNode} [trailing]  with `strips`, a node after the two strips in the rail's icon column (never disabled with them)
 */
export default function AlignmentGrid({ onAlign, items = ALIGN_BUTTONS, disabled = false, className = '', layout: layoutProp, trailing }) {
  const strip = (axis) => items.filter((b) => b.axis === axis)
  const layout = layoutProp ?? 'stacked'
  if (layout === 'strips') {
    const group = (axis) => (
      <fieldset disabled={disabled} className="contents">
        <ButtonGroup variant="icons" className="w-full"
          options={strip(axis).map((b) => ({ icon: b.icon, ariaLabel: b.title, onPress: () => onAlign?.(b.axis, b.mode) }))} />
      </fieldset>
    )
    return <FieldPair className={className} first={group('h')} second={group('v')} trailing={trailing} />
  }

  return (
    <fieldset disabled={disabled} className={`kol-alignment-grid m-0 flex min-w-0 flex-col gap-1 border-0 p-0 ${className}`.trim()}>
      {['h', 'v'].map((axis) => {
        const cells = strip(axis)
        if (!cells.length) return null
        return (
          <ButtonGroup key={axis} variant="icons" className="w-full"
            options={cells.map((b) => ({ icon: b.icon, ariaLabel: b.title, onPress: () => onAlign?.(b.axis, b.mode) }))} />
        )
      })}
    </fieldset>
  )
}
