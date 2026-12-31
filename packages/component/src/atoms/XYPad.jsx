import usePadPointer from '../hooks/usePadPointer.js'

/**
 * XYPad: Drag one point to set two values.
 *
 * It fills its column and stays square. Top is the high end of y.
 *
 * @param {number}    xValue          x, in the x range
 * @param {number}    yValue          y, in the y range
 * @param {number}    [xMin=0]        x at the left edge
 * @param {number}    [xMax=1]        x at the right edge
 * @param {number}    [yMin=0]        y at the bottom edge
 * @param {number}    [yMax=1]        y at the top edge
 * @param {Function}  [onChange]      `(x, y) => void`, on press and on every move while held
 * @param {ReactNode} [xLabel]        the name above the pad on the left
 * @param {ReactNode} [yLabel]        the name above the pad on the right
 * @param {string}    [className]     extra classes
 */
export default function XYPad({
  xValue, yValue,
  xMin = 0, xMax = 1,
  yMin = 0, yMax = 1,
  onChange,
  xLabel,
  yLabel,
  className = '',
}) {
  const inside = (n) => Math.max(0, Math.min(1, n))
  const press = usePadPointer((px, py) => onChange?.(xMin + inside(px) * (xMax - xMin), yMax - inside(py) * (yMax - yMin)))

  const span = (max, min) => (max - min) || 1
  const puckX = ((xValue - xMin) / span(xMax, xMin)) * 100
  const puckY = (1 - (yValue - yMin) / span(yMax, yMin)) * 100

  return (
    <div className={`kol-xy flex w-full min-w-0 flex-col gap-1 ${className}`.trim()}>
      <div className="kol-xy-pad-labels flex justify-between">
        <span>{xLabel}</span>
        <span>{yLabel}</span>
      </div>
      <div
        {...press}
        className="kol-xy-pad relative w-full aspect-square cursor-crosshair touch-none"
      >
        <div className="kol-xy-pad-guide absolute inset-x-0 top-1/2 h-px" />
        <div className="kol-xy-pad-guide absolute inset-y-0 left-1/2 w-px" />
        <div
          className="kol-xy-pad-puck absolute pointer-events-none"
          style={{ left: `${puckX}%`, top: `${puckY}%` }}
        />
      </div>
    </div>
  )
}
