import { IconLoader } from '@kolkrabbi/kol-icons'
import Toggle from './Toggle.jsx'
import { QUIET } from './Rating.jsx'

const NEXT = { pick: 'reject', reject: null }
const NAME = { pick: 'Picked', reject: 'Rejected' }
const ICON = { pick: 'flag', reject: 'flag-x' }

/**
 * RatingFlag: A flag that says picked, rejected or neither. A press goes from no flag to picked, to rejected, to no flag.
 *
 * @param {'pick'|'reject'|null} [value=null]      the flag
 * @param {Function}             [onChange]        `(value) => void`
 * @param {boolean}              [quiet=false]     with no flag, hidden until the `group` round it is pointed at, focused or selected; pass `false` to force it shown
 * @param {boolean}              [readOnly=false]  shows the flag and takes no press; draws nothing with no flag
 * @param {boolean}              [disabled=false]  cannot be pressed
 * @param {string}               [className]       extra classes
 */
export default function RatingFlag({ value = null, onChange, quiet = false, readOnly = false, disabled = false, className = '' }) {
  if (readOnly) {
    return ICON[value]
      ? <span role="img" aria-label={NAME[value]} className={`inline-flex size-6 shrink-0 items-center justify-center text-oq-96 ${className}`.trim()}><IconLoader name={ICON[value]} size={16} /></span>
      : null
  }
  return (
    <Toggle variant="plain" icon="flag" iconOn={ICON[value]} label={NAME[value] ?? 'Flag'} title={NAME[value] ?? 'No flag'} pressed={value != null} disabled={disabled}
      onChange={() => onChange?.(value == null ? 'pick' : NEXT[value] ?? null)} className={`${quiet && value == null ? QUIET : ''} ${className}`.trim()} />
  )
}
