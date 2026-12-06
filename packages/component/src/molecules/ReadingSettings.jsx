import Button from '../atoms/Button.jsx'
import Dropdown from './Dropdown.jsx'
import QuantityInput from './QuantityInput.jsx'
import TabsRow from './TabsRow.jsx'
import LabeledControl from './LabeledControl.jsx'

/* taxonomy-ok: molecule — float Dropdowns, QuantityInput, TabsRow and Button, each in a float LabeledControl */

const TRACK = 'w-full rounded-full bg-[var(--kol-app-well)] p-1 [&>button]:flex-1 [&>button]:justify-center'

/**
 * ReadingSettings — The controls for how the text is set. How the text is set: the Reading side of `ReadingPanel` (float-everything W11 row 151, 2026-11-04 —
 * style-float--kol-ds-ui W2.9 `Contextual reading panel · Reading`). Each setting is a `LabeledControl` (the
 * float label, as written, 8 over the control — plan-2026-11-12-float-rails-figma W12.1; it drew its own uppercase
 * `kol-app-ruler` label until then), 24 between: the theme pick (`themes` — a row of kol-styleguide `ThemeTile`s; kol-component cannot import
 * it), the face as a float Dropdown, the size as the float QuantityInput (`22 px`), leading and width as float
 * Dropdowns, the page flow as the float chip track (Scroll · Pages, fg-16 on the well), and `Reset defaults` as the
 * secondary float capsule. Every control is a shipped float part, worn whole.
 *
 * @param {ReactNode} [themes]   the theme row
 * @param {string}    [font]     · {Array} [fonts] `[{ value, label }]` · {Function} [onFont]
 * @param {number}    [size]     px · {Function} [onSize] · {number} [minSize] (12) · {number} [maxSize] (40)
 * @param {string}    [leading]  · {Array} [leadings] · {Function} [onLeading]
 * @param {string}    [width]    · {Array} [widths] · {Function} [onWidth]
 * @param {string}    [flow]     · {Array} [flows] (default Scroll · Pages) · {Function} [onFlow]
 * @param {Function}  [onReset]  · {string} [resetLabel] default `Reset defaults`
 * @param {Object}    [labels]   the heads: `{ theme, font, size, leading, width, flow }`
 * @param {string}    [className]
 */
const LABELS = { theme: 'Theme', font: 'Font', size: 'Text size', leading: 'Line height', width: 'Reading width', flow: 'Page flow' }
const FLOWS = [{ value: 'scroll', label: 'Scroll' }, { value: 'pages', label: 'Pages' }]

export default function ReadingSettings({ themes, font, fonts = [], onFont, size = 22, onSize, minSize = 12, maxSize = 40, leading, leadings = [], onLeading, width, widths = [], onWidth, flow = 'scroll', flows = FLOWS, onFlow, onReset, resetLabel = 'Reset defaults', labels: l = {}, className = '' }) {
  const L = { ...LABELS, ...l }
  return (
    <div className={`flex flex-col gap-6 ${className}`.trim()}>
      {themes && <LabeledControl label={L.theme}><div className="flex gap-2">{themes}</div></LabeledControl>}
      {fonts.length > 0 && <LabeledControl label={L.font}><Dropdown size="md" options={fonts} value={font} onChange={onFont} className="w-full" /></LabeledControl>}
      <LabeledControl label={L.size}><QuantityInput unit="px" ariaLabel="text size" value={size} onChange={onSize} min={minSize} max={maxSize} className="w-full" /></LabeledControl>
      {leadings.length > 0 && <LabeledControl label={L.leading}><Dropdown size="md" options={leadings} value={leading} onChange={onLeading} className="w-full" /></LabeledControl>}
      {widths.length > 0 && <LabeledControl label={L.width}><Dropdown size="md" options={widths} value={width} onChange={onWidth} className="w-full" /></LabeledControl>}
      <LabeledControl label={L.flow}><TabsRow size="xs" overflow="wrap" tabs={flows} value={flow} onChange={onFlow} ariaLabel={L.flow} className={TRACK} /></LabeledControl>
      {onReset && <Button tone="secondary" size="lg" onClick={onReset} className="mt-4 w-full justify-center">{resetLabel}</Button>}
    </div>
  )
}
