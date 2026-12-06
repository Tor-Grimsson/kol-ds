import { useRef, useState } from 'react'
import Input from '../atoms/Input.jsx'
import IconGlyph from '../utilities/IconGlyph.jsx'
import { Menu } from './Menu.jsx'

/* taxonomy-ok: molecule — an Input with its mode menu */

/**
 * InputMode — An Input with its mode menu. Figma's W, H and gap fields (SelectionHeadSplitAndFigmaGaps row 7, kol-fxr
 * 2026-12-05). The ⌄ at the field's end (the set's chevron in the 12 box, `.kol-chevron`) opens the one `Menu`
 * under the field, as Dropdown's field opens it: at least the field's width, a check on the picked mode, Escape or a pick
 * closes it and the focus goes back to the ⌄. `modeTag`: the picked mode's label stands at the end in place of the ⌄
 * (Figma's H at Hug: "442 Hug", the tag in the value's ink, the value in the affixes' ink) and opens the same menu; the
 * value stays editable, a commit is the caller's to turn back to a fixed mode. Every Input prop passes through.
 *
 *   <InputMode size="sm" prefix="W" value={w} onCommit={setW} modes={['Fixed', 'Hug', 'Fill']} mode={wMode} onModeChange={setWMode} />
 *   <InputMode size="sm" prefix="H" value={h} onCommit={setH} modes={modes} mode="Hug" modeTag onModeChange={setHMode} />
 *
 * @param {Array}    modes          strings or `{ value, label }`
 * @param {string}   [mode]         the picked mode's value
 * @param {Function} [onModeChange] `(value) => void`
 * @param {boolean}  [modeTag]      the picked mode's label at the end in place of the ⌄, the value quiet
 */
export default function InputMode({ modes = [], mode, onModeChange, modeTag = false, inputClassName = '', disabled, ...rest }) {
  const trigger = useRef(null)
  const [anchor, setAnchor] = useState(null)
  const list = modes.map((m) => (typeof m === 'string' ? { value: m, label: m } : m))
  const picked = list.find((m) => String(m.value) === String(mode))
  const tag = modeTag && picked
  const close = () => { setAnchor(null); trigger.current?.focus({ preventScroll: true }) }
  return (
    <>
      <Input
        {...rest}
        disabled={disabled}
        inputClassName={`${tag ? 'kol-input-value--quiet ' : ''}${inputClassName}`.trim()}
        slotRight={
          <button ref={trigger} type="button" aria-haspopup="menu" aria-expanded={!!anchor} aria-label={picked?.label}
            disabled={disabled} className="kol-input-mode text-auto"
            onClick={(e) => (anchor ? close() : setAnchor(e.currentTarget.closest('.kol-input')))}>
            {tag ? picked.label : <IconGlyph name="chevron-down" />}
          </button>
        }
      />
      <Menu
        anchor={anchor}
        open={!!anchor}
        onClose={close}
        onSelect={(row) => onModeChange?.(row.value)}
        groups={[list.map((m) => ({ label: m.label, value: m.value, check: m === picked, highlighted: m === picked }))]}
        placement="bottom-start"
        aria-label={picked?.label}
        minWidth={anchor?.offsetWidth}
      />
    </>
  )
}
