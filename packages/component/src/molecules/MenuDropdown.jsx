import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { toneClass } from '../utilities/tone.js'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { MenuList } from './MenuList.jsx'
import { Menu } from './Menu.jsx'
import { warnOnce } from '../atoms/buttonOldNames.jsx'
import IconGlyph from '../utilities/IconGlyph.jsx'
import { glyphSize, indicatorSize } from '../hooks/glyphLadders.js'

const ROW_PAD = { xs: 'px-2', sm: 'px-2', md: 'px-2', lg: 'px-2' }
const ROW_H = { xs: 'h-[var(--kol-ctl-xs)]', sm: 'h-[var(--kol-ctl-sm)]', md: 'h-[var(--kol-ctl-md)]', lg: 'h-[var(--kol-ctl-lg)]' }
const ROW = { xs: `kol-control-xs ${ROW_PAD.xs} ${ROW_H.xs}`, sm: `kol-control-sm ${ROW_PAD.sm} ${ROW_H.sm}`, md: `kol-control-md ${ROW_PAD.md} ${ROW_H.md}`, lg: `kol-control-lg ${ROW_PAD.lg} ${ROW_H.lg}` }

const LEGACY_VARIANTS = { default: 'primary', subtle: 'primary', minimal: 'outline' }

function DropdownField({ size, tone, value, options = [], onChange, menu, ariaLabel, align = 'left', className = '', variant, ...rest }) {
  if (['primary', 'grey'].includes(tone)) warnOnce('Dropdown:tone', 'MenuDropdown: with fused={false}, tone="primary" is now variant="primary"')
  const ref = useRef(null)
  const [open, setOpen] = useState(false)
  const look = LEGACY_VARIANTS[variant] ?? variant
  const outlined = !['primary', 'grey', 'raised'].includes(look ?? tone)
  const xs = false
  const all = options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o)).filter((o) => !o?.heading)
  const opts = all.filter((o) => !o?.divider)
  const current = opts.find((o) => String(o.value) === String(value)) ?? (value != null && value !== '' && opts.length ? { label: value } : opts[0]) ?? { label: value }
  const close = () => { setOpen(false); ref.current?.focus({ preventScroll: true }) }
  const groups = [[]]
  const held = opts.includes(current)
  for (const o of all) {
    if (o.divider) { if (groups.at(-1).length) groups.push([]); continue }
    const on = o === current
    groups.at(-1).push({ label: o.label, value: o.value, check: held ? on : undefined, highlighted: on })
  }
  return (
    <>
      <button
        ref={ref}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={ariaLabel}
        data-kol-dropdown=""
        onClick={() => (open ? close() : setOpen(true))}
        onKeyDown={(e) => {
          if (!['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(e.key)) return
          e.preventDefault(); e.stopPropagation()
          if (e.key !== 'ArrowUp') setOpen(true)
        }}
        className={`kol-dd-field kol-dd--kolbox${outlined ? ' kol-dd-field--outlined' : ''}${outlined && open ? ' is-open' : ''}${!outlined && !xs ? ' kol-dd-field--filled' : ''} relative flex min-w-0 cursor-pointer items-center disabled:cursor-default disabled:opacity-40 ${xs ? 'h-[var(--kol-dd-field-xs-h,var(--kol-ctl-xs))] bg-transparent' : 'h-[var(--kol-dd-field-h,var(--kol-ctl-sm))]'} text-left outline-none ${outlined ? (xs ? 'gap-0.5 border pr-[3px] pl-[7px]' : 'gap-2 border px-2') : `gap-1 pr-1 ${look ? 'pl-2' : 'pl-3'} focus-visible:outline-1`} ${className}`}
        {...rest}
      >
        <span className="min-w-0 flex-1 truncate">{current?.label}</span>
        <IconGlyph name="chevron-down" className="kol-dd-field-caret kol-dd-caret--kolbox pointer-events-none" />
      </button>
      {menu ? menu({ anchor: ref, open, onClose: close }) : <Menu
        anchor={ref}
        open={open}
        onClose={close}
        onSelect={(row) => onChange?.(typeof row.value === 'number' ? row.value : String(row.value))}
        groups={groups}
        placement={/right/.test(align) ? 'bottom-end' : 'bottom-start'}
        aria-label={ariaLabel}
        minWidth={ref.current?.offsetWidth}
      />}
    </>
  )
}

/**
 * MenuDropdown — Pick one value from a list. (`Dropdown` is its old name, kept working.)
 *
 * @param {Array} [options=[]] `{ value, label, icon?, shortcut?, disabled? }`, a word or a number, or `{ heading }` and `{ divider: true }` to group them
 * @param {*} [value] the picked value
 * @param {Function} [onChange] `(value)` when a row is picked
 * @param {'xs'|'sm'|'md'|'lg'} [size=xs] the trigger's height, and its list's rows and text
 * @param {'primary'|'secondary'|'accent'|'outline'|'ghost'|'text'} [variant] the trigger's look: a fill, a line, nothing, or `text`, the word and its chevron with no box; unset, the tone around it. Only outline, ghost and text have a hover
 * @param {string} [tone=default] the tone of the trigger and its list, `inverse` for a washed ground
 * @param {number} [maxRows=10] rows shown before the list scrolls
 * @param {number|string} [rowHeight] a row's height, when it must differ from the trigger's
 * @param {boolean} [multiple=false] deprecated 2026-12-20, use MenuSelect with checkbox rows; still works: several values, the list stays open
 * @param {string} [label] deprecated 2026-12-20, use MenuSelect's `label`; the trigger's text when `multiple`
 * @param {ReactNode} [triggerAdornment] a node at the trigger's end
 * @param {Function} [onOptionHover] `(value | null)` as the pointer moves over the rows, for a live preview
 * @param {boolean} [defaultOpen=false] opens on mount
 * @param {string} [id] the trigger's id, so a label elsewhere points at it (Field sets it)
 * @param {boolean} [disabled=false] the trigger cannot be pressed
 * @param {boolean} [stayOpen=false] an outside press does not close it, and the page still scrolls
 * @param {boolean} [fused=true] the list hangs from the trigger; `false` draws the field and a free list
 * @param {string} [ariaLabel] names it for a screen reader
 * @param {'tertiary'|'sunken'|'primary'|'secondary'} [ground=tertiary] the menu's ground, one of four surfaces, for its list
 * @param {string} [className] on the trigger's root
 */
const MenuDropdown = ({ fused, ...props }) => ((fused ?? true) ? <DropdownOn {...props} /> : <DropdownField {...props} />)

const DropdownOn = ({
  options: given = [],
  value,
  onChange,
  size,
  variant,
  tone = 'default',
  maxRows = 10,
  rowHeight,
  onOptionHover,
  iconOnly,
  triggerAdornment,
  defaultOpen = false,
  stayOpen = false,
  ariaLabel,
  multiple = false,
  label,
  className = '',
  ground,
  id,
  'aria-describedby': describedBy,
  'aria-invalid': ariaInvalid,
  disabled,
}) => {
  const options = given.map((o) => (o != null && typeof o === 'object' ? o : { value: o, label: String(o) }))
  const [isOpen, setIsOpen] = useState(defaultOpen)

  const triggerRef = useRef(null)
  const [scale, setScale] = useState(1)
  const [inPanel, setInPanel] = useState(false)
  const [fill, setFill] = useState('')
  useLayoutEffect(() => {
    if (!isOpen || !triggerRef.current) return
    const laid = triggerRef.current.offsetWidth
    const s = laid ? triggerRef.current.getBoundingClientRect().width / laid : 1
    setScale(Math.abs(s - 1) > 0.01 ? s : 1)
    setInPanel(!!triggerRef.current.closest('.kol-hw-panel'))
    setFill(getComputedStyle(triggerRef.current).getPropertyValue('--kol-btn-tone-bg').trim())
  }, [isOpen])

  const resolvedSize = size || 'xs'

  if (variant === 'raised') { variant = undefined; tone = 'primary' }
  if (iconOnly) warnOnce('Dropdown:iconOnly', 'MenuDropdown: iconOnly is gone; an icon that opens a list is a Button with a Menu')
  const text = variant === 'text'
  if (text) variant = 'ghost'
  if (multiple) warnOnce('Dropdown:multiple', 'MenuDropdown `multiple` is deprecated: use MenuSelect with checkbox rows.')
  const resolvedVariant = LEGACY_VARIANTS[variant] || variant

  const handleSelect = (option) => {
    onChange?.(option.value)
    if (!multiple) setIsOpen(false)
  }

  const hovered = useRef(null)
  const reportHover = (v) => {
    if (hovered.current === v) return
    hovered.current = v
    onOptionHover?.(v)
  }
  useEffect(() => {
    if (isOpen || hovered.current == null) return
    hovered.current = null
    onOptionHover?.(null)
  }, [isOpen]) // eslint-disable-line react-hooks/exhaustive-deps

  const choices = options.filter((opt) => !opt?.divider && !opt?.heading)
  const picked = multiple ? (value instanceof Set ? value : new Set(value ?? [])) : null
  const currentOption = multiple ? { label } : choices.find((opt) => opt.value === value) || choices[0]

  const listRef = useRef(null)
  useEffect(() => {
    if (!isOpen) return
    const idx = options.findIndex((opt) => !opt?.divider && !opt?.heading && opt.value === currentOption?.value)
    listRef.current?.children[idx]?.scrollIntoView({ block: 'nearest' })
  }, [isOpen]) // eslint-disable-line react-hooks/exhaustive-deps

  const triggerCls = [
    'kol-btn',
    resolvedVariant === 'grey' ? 'kol-dd-trigger--grey' : resolvedVariant === 'secondary' ? 'kol-tone-primary kol-btn-strong' : resolvedVariant === 'raised' ? 'kol-dd-trigger--raised' : resolvedVariant && `kol-btn-${resolvedVariant}`,
    `kol-btn-${resolvedSize}`,
    'kol-dd-trigger',
    text && 'kol-dd-trigger--text',
    isOpen && 'kol-dd-trigger--open',
    toneClass(tone),
  ].filter(Boolean).join(' ')

  const trig = ({ props }) => (
      <button
        ref={triggerRef}
        {...props}
        id={id}
        disabled={disabled}
        aria-describedby={describedBy}
        aria-invalid={ariaInvalid}
        type="button"
        className={triggerCls}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={ariaLabel ? [ariaLabel, currentOption?.label].filter((t) => typeof t === 'string' && t).join(', ') : undefined}
        data-state={isOpen ? 'open' : 'closed'}
      >
        {(
          <>
            <span className="kol-dd-label">
              <span>{currentOption?.label}</span>
              {choices.map((option) => (
                <span key={option.value} className="kol-dd-ghost" aria-hidden="true">
                  {option.label}
                </span>
              ))}
              {multiple && <span className="kol-dd-ghost" aria-hidden="true">{currentOption.label}</span>}
            </span>
            <IconLoader name="chevron-down" size={`var(--kol-dd-caret, ${indicatorSize(resolvedSize)}px)`} className="kol-dd-caret" />
          </>
        )}
        {triggerAdornment}
      </button>
  )

  const headingCls = `kol-menu-label ${ROW_H[resolvedSize] ?? ROW_H.xs} ${ROW_PAD[resolvedSize] ?? ROW_PAD.xs} flex shrink-0 items-center text-meta`
  const items = options.map((option, i) => {
    if (option?.divider) return { divider: true, key: `divider-${i}` }
    if (option?.heading) return { heading: option.heading, key: `heading-${i}` }
    const isActive = multiple ? picked.has(option.value) : option.value === currentOption?.value
    return {
      key: option.value,
      hover: false,
      size: resolvedSize,
      rowClass: ROW[resolvedSize] ?? ROW.xs,
      height: rowHeight,
      onPointerEnter: onOptionHover ? () => reportHover(option.value) : undefined,
      onPointerLeave: onOptionHover ? () => reportHover(null) : undefined,
      onClick: () => handleSelect(option),
      disabled: option.disabled,
      check: multiple ? isActive : undefined,
      indicator: isActive && !multiple ? 'dot' : undefined,
      shortcut: isActive && !multiple ? undefined : option.shortcut,
      label: option.icon ? (
        <>
          <span className="shrink-0 inline-flex items-center" style={{ marginRight: 'var(--kol-spacing-2)' }}>
            <IconLoader name={option.icon} size={glyphSize(resolvedSize)} />
          </span>
          {option.label}
        </>
      ) : option.label,
    }
  })

  return (
    <Menu
      fused
      ground={ground}
      size={resolvedSize}
      role="listbox"
      open={isOpen}
      onOpenChange={setIsOpen}
      stayOpen={stayOpen}
      closeOnSelect={!multiple}
      rootClassName={`kol-dd-root relative inline-flex align-top ${className}`}
      trigger={trig}
      panelClassName={`${text ? 'kol-dd-panel--text' : resolvedVariant ? `kol-dd-panel--${resolvedVariant}` : ''} ${toneClass(tone)} ${inPanel ? 'kol-hw-panel' : ''}`.replace(/\s+/g, ' ').trim()}
      panelStyle={{
        '--kol-dd-max-rows': maxRows ?? 10,
        '--kol-dd-list-bg': fill || undefined,
        '--kol-dd-row-h': rowHeight == null ? `var(--kol-ctl-${resolvedSize})` : typeof rowHeight === 'number' ? `${rowHeight}px` : rowHeight,
      }}
    >
        <div className="kol-dd-div" />

        <div ref={listRef} className="kol-dd-list flex flex-col gap-[var(--kol-spacing-0-5)]" role="listbox" aria-multiselectable={multiple || undefined} style={scale !== 1 ? { zoom: scale } : undefined}>
          <MenuList items={items} dividerClassName="my-1" headingClassName={headingCls} />
        </div>
    </Menu>
  )
}

export default MenuDropdown

/** @deprecated Dropdown — The old name of MenuDropdown; it draws the same and warns once. */
export function Dropdown(props) {
  warnOnce('Dropdown:name', 'Dropdown is now MenuDropdown: the same part under its family name.')
  return <MenuDropdown {...props} />
}
