import { warnOnce } from '@kolkrabbi/kol-component/utilities/Lights'
import KnobPanel from './KnobPanel.jsx'
import KnobDrawn from './knob/KnobDrawn.jsx'

/** The old dial's size in px, to the nearest new size. */
const nearest = (px) => (px < 32 ? 'xs' : px < 52 ? 'md' : 'lg')
/** The panel's names on the other looks, which have three sizes. */
const LOOK_SIZE = { xs: 'xs', sm: 'md', md: 'md', lg: 'lg', xl: 'lg' }

/**
 * The drawing counts from 0; `min`, `max` and `step` are only at its edge. With a range it counts 0 to 100, as its points do.
 * Shared by ControlKnob and ControlKnobGroup.
 */
export function KnobAt({ value = 0, onChange, min = 0, max = 100, step, defaultValue, range, onRangeChange, ...props }) {
  const span = max - min || 1
  const top = range ? 100 : span
  const inner = (v) => ((v - min) / span) * top
  const decimals = step ? String(step).split('.')[1]?.length ?? 0 : 0
  const outward = (v) => { const n = min + (v / top) * span; return step ? Number((Math.round((n - min) / step) * step + min).toFixed(decimals)) : Math.round(n * 1000) / 1000 }
  return (
    <KnobDrawn {...props} value={inner(value)} max={top} start={inner(defaultValue ?? min)} onChange={(v) => onChange?.(outward(v))}
      range={range?.map(inner)} onRange={onRangeChange && ((r) => onRangeChange(r.map(outward)))} />
  )
}

/**
 * ControlKnob — A knob to set a number. A knob you drag up and down to set a number, or sideways on the wheel.
 *
 * Arrow keys move it one step, and Alt and a press put it back to `defaultValue`. Its marks, ring and range are ControlKnobGroup's;
 * its label and fields are ControlGroup's.
 *
 * @param {'flat'|'cap'|'scalloped'|'bar'|'chickenhead'|'wheel'|'panel'} [variant='flat']  the look; `panel` is the small knob of a hardware rack
 * @param {'dark'|'light'|'outline'} [finish='dark']  a black knob with a white mark, a grey one with a black mark, or lines in the text color
 * @param {'line'|'dot'}     [pointer='line']   `flat`: the indicator
 * @param {string}           [color]            any color: the cap on `cap`, the indicator on the others
 * @param {boolean}          [glow=false]       lights up the indicator; not on `cap`
 * @param {boolean}          [endless=false]    it has no ends
 * @param {number}           [value=0]          the number, from `min` to `max`
 * @param {Function}         [onChange]         `(next) => void`, while turning
 * @param {number}           [min=0]            the lowest number
 * @param {number}           [max=100]          the highest number
 * @param {number}           [step]             rounds what it hands out; unset, whole numbers, tenths on the wheel
 * @param {number}           [defaultValue]     the number Alt and a press go back to; unset, `min`
 * @param {'xs'|'md'|'lg'|'sm'} [size='md']     xs 24, md 40, lg 64, the round part; the middle is 16, 24, 40 on flat and cap. `panel`: 24, 32, 40 or 64 as xs, sm, md, lg
 * @param {string[]}         [words]            names in place of numbers around it, with ControlKnobGroup's `numbers`
 * @param {number}           [sweep=270]        how far it turns from end to end, in degrees
 * @param {boolean}          [disabled=false]   cannot be turned
 * @param {string}           [id]               its id
 * @param {string}           [aria-label='Amount']  its name
 * @param {string}           [label]            `panel`: the name beside it
 * @param {'column'|'row'|'row-left'|'row-right'} [labelPlacement='column']  `panel`: where the name sits
 * @param {boolean}          [bipolar=false]    `panel`: runs from -100 to 100 with the middle as rest
 * @param {number}           [labelMinWidth]    `panel`, `row-right`: the name's least width
 * @param {Function}         [onHold]           `panel`: `({ label, value, min, max, defaultValue }) => void` on a long press
 */
export default function ControlKnob({ variant = 'flat', size, label, labelPlacement, bipolar, labelMinWidth, onHold, formatValue, ...props }) {
  if (variant === 'panel') {
    const { value = 0, onChange, min, max, defaultValue } = props
    return <KnobPanel value={value} onChange={onChange} min={bipolar && (min ?? 0) === 0 ? undefined : min} max={max} label={label} variant={labelPlacement} bipolar={bipolar} labelMinWidth={labelMinWidth} size={typeof size === 'string' ? size : undefined} defaultValue={defaultValue} onHold={onHold} />
  }
  if (variant === 'dial') warnOnce('ControlKnob variant="dial" is gone: it draws variant="flat"')
  if (typeof size === 'number') warnOnce('ControlKnob size is xs, md or lg now, not a number of px')
  if (formatValue) warnOnce('ControlKnob formatValue is gone: a ControlGroup puts the value beside it')
  const { scale, marks, ends, side, ring, range, onRangeChange, limits, ...knob } = props
  return <KnobAt {...knob} variant={variant === 'dial' ? 'flat' : variant} size={typeof size === 'number' ? nearest(size) : LOOK_SIZE[size] ?? 'md'} aria-label={props['aria-label'] ?? label} />
}
ControlKnob.kolControl = 'knob'
