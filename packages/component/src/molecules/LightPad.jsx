import Input from '../atoms/Input.jsx'
import IconGlyph from '../utilities/IconGlyph.jsx'
import usePadPointer from '../hooks/usePadPointer.js'

/** How far from the pad's centre the light stands at full strength, as a part of the pad's width. */
const REACH = 0.35
const TURN = { ArrowLeft: -1, ArrowRight: 1, ArrowDown: -1, ArrowUp: 1 }

const turned = (deg) => ((Math.round(deg) % 360) + 360) % 360
const percent = (n) => Math.min(100, Math.max(0, Math.round(n)))
const typed = (text, set) => { const n = parseFloat(text.replace(',', '.')); if (Number.isFinite(n)) set(n) }

/**
 * LightPad: Drag a light round a shape to set its angle and its strength.
 *
 * The angle is where the light stands: 0 is above, 90 at the right. The strength is how far it is from the centre. On the pad
 * the left and right arrow keys turn it and up and down change the strength, one at a time, ten with Shift. Without `strength`
 * it sets an angle only: the light stays on its ring and all four keys turn it.
 *
 * @param {number}              [angle=0]                    degrees, 0 to 360, clockwise from above
 * @param {number}              [strength]                   percent, 0 to 100; unset, there is only the angle
 * @param {Function}            [onChange]                   `({ angle, strength }) => void`, from the light, the keys and the fields; `{ angle }` without a strength
 * @param {'xs'|'sm'|'md'|'lg'} [size='xs']                  the fields; the pad is two of them and their gap high
 * @param {string}              [angleLabel='Angle']         the angle field's name
 * @param {string}              [strengthLabel='Strength']   the strength field's name
 * @param {boolean}             [disabled=false]             cannot be changed
 * @param {string}              [aria-label='Light']         the pad's name
 * @param {string}              [className]                  extra classes
 */
export default function LightPad({ angle = 0, strength, onChange, size = 'xs', angleLabel = 'Angle', strengthLabel = 'Strength', disabled = false, 'aria-label': ariaLabel = 'Light', className = '', ...rest }) {
  const only = strength == null
  const at = turned(angle)
  const power = only ? 100 : percent(strength)
  const set = (nextAngle, nextStrength = power) => onChange?.(only ? { angle: turned(nextAngle) } : { angle: turned(nextAngle), strength: percent(nextStrength) })

  const press = usePadPointer((px, py) => {
    const x = px - 0.5, y = py - 0.5
    const far = Math.hypot(x, y)
    set(far ? (Math.atan2(x, -y) * 180) / Math.PI : at, (far / REACH) * 100)
  })
  const onKeyDown = (e) => {
    if (!TURN[e.key] || e.metaKey || e.ctrlKey || e.altKey) return
    e.preventDefault()
    e.stopPropagation()
    const by = TURN[e.key] * (e.shiftKey ? 10 : 1)
    if (!only && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) set(at, power + by)
    else set(at + by)
  }

  const rad = (at * Math.PI) / 180
  const out = REACH * power
  return (
    <div {...rest} data-light-pad="" className={`kol-xy kol-light-pad kol-light-pad--${size} flex w-full min-w-0 items-center gap-2 ${className}`.trim()}>
      <div
        {...(!disabled && { ...press, onKeyDown })}
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-label={ariaLabel}
        aria-valuemin={0}
        aria-valuemax={360}
        aria-valuenow={at}
        aria-valuetext={only ? `${at} degrees` : `${at} degrees, ${power} percent`}
        aria-disabled={disabled || undefined}
        className={`kol-xy-pad kol-light-pad-square relative aspect-square shrink-0 touch-none overflow-hidden ${disabled ? 'opacity-50' : 'cursor-crosshair'}`}
        style={{ '--kol-light-angle': at, '--kol-light-strength': power }}
      >
        <span aria-hidden="true" className="kol-light-pad-shape pointer-events-none absolute top-1/3 left-1/3 right-0 bottom-0" />
        <span aria-hidden="true" className="kol-light-pad-light pointer-events-none absolute flex -translate-x-1/2 -translate-y-1/2" style={{ left: `${50 + Math.sin(rad) * out}%`, top: `${50 - Math.cos(rad) * out}%` }}>
          <IconGlyph name="brightness" />
        </span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <Input size={size} unit="°" inputMode="decimal" aria-label={angleLabel} value={at} onCommit={(text) => typed(text, (n) => set(n))} disabled={disabled} className="w-full min-w-0" />
        {!only && <Input size={size} unit="%" inputMode="decimal" aria-label={strengthLabel} value={power} onCommit={(text) => typed(text, (n) => set(at, n))} disabled={disabled} className="w-full min-w-0" />}
      </div>
    </div>
  )
}
