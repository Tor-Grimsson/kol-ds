import Button from '../atoms/Button.jsx'
import Dropdown from './Dropdown.jsx'

/* taxonomy-ok: molecule — a Dropdown with its previous and next Buttons */

/**
 * DropdownStepper — A Dropdown with previous and next buttons round it.
 *
 * It draws its three parts with no wrapper, so they sit in the caller's row. With one option the buttons are not drawn.
 *
 * @param {string} [value] the picked value
 * @param {Array} [options=[]] the Dropdown's options
 * @param {Function} [onChange] `(value)` when a row is picked
 * @param {Function} [onStep] `(-1 | 1)` when a button is pressed
 * @param {string} [prevLabel=Previous] the previous button's name
 * @param {string} [nextLabel=Next] the next button's name
 * @param {'xs'|'sm'|'md'|'lg'} [size=xs] the height of all three
 * @param {string} [variant] the buttons' and the Dropdown's
 * @param {boolean} [fused] the Dropdown's
 * @param {string} [className=min-w-0 flex-1] the Dropdown's
 */
export default function DropdownStepper({ value, options = [], onChange, onStep, prevLabel = 'Previous', nextLabel = 'Next', variant, size, fused, className = 'min-w-0 flex-1' }) {
  const steps = options.length > 1
  return (
    <>
      {steps && <Button variant={variant} size={size} iconOnly="chevron-left" aria-label={prevLabel} onClick={() => onStep?.(-1)} />}
      <Dropdown variant={variant} size={size} fused={fused} className={className} value={value} options={options} onChange={onChange} />
      {steps && <Button variant={variant} size={size} iconOnly="chevron-right" aria-label={nextLabel} onClick={() => onStep?.(1)} />}
    </>
  )
}
