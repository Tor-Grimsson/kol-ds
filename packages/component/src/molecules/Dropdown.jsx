import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { toneClass } from '../utilities/tone.js'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { MenuList } from './MenuList.jsx'
import { Menu } from './Menu.jsx'
import IconGlyph from '../utilities/IconGlyph.jsx'
import { glyphSize, indicatorSize } from '../hooks/glyphLadders.js'

/**
 * Dropdown — Pick one value from a list. trigger IS button chrome (2026-07-08 chrome law).
 *
 * The trigger emits `kol-btn kol-btn-{variant} kol-btn-{size}` so it renders
 * pixel-identical to a Button of the same variant/size — fills, hover,
 * active, focus ring all come from the button rules in kol-theme.
 * `.kol-dd-*` classes only add trigger layout + the open/panel fusion.
 *
 *   variant unset (default)     — the tone of the nearest `kol-tone-*` wrapper,
 *     else primary (tone-is-the-ground-axis, 2026-09-03)
 *   variant="primary"           — filled trigger; open panel continues the
 *     same fill (one piece: no border, no gap, hairline divider inside)
 *   variant="grey"              — oq-12 filled trigger (opaque per the fill
 *                                 law); panel continues it
 *   tone="inverse"              — the dark chip (`fg-ab-24`) for a washed
 *                                 plane, the panel continuing it (ControlToneInverse,
 *                                 kol-website 2026-08-27); same prop on ViewToggle · Input
 *   variant="raised"            — RETIRING (2026-10-31): an alias of `tone="primary"`, the ground it only ever
 *                                 differed by. Use the tone.
 *   variant="outline"           — bordered trigger; open panel carries the
 *     same border, trigger's bottom edge acts as the divider
 *
 * Legacy aliases (pre-law variants, kept so call-sites don't break):
 *   default → primary · subtle → primary · minimal → outline
 *
 * Size: dropdowns are `sm` at EVERY viewport unless the consumer passes an
 * explicit `size` prop (user law 2026-07-28 — desktop is sm, always, and
 * smaller viewports never resolve larger than desktop). The old auto-ramp
 * (lg ≥1024 / md ≥768 / sm below) is gone.
 *
 * An action menu (rows as data under a trigger) is `Menu` (the Menu* family, 2026-10-31), not this.
 */

const ROW_PAD = { xs: 'px-1', sm: 'px-2', md: 'px-3', lg: 'px-4' }
const ROW_H = { xs: 'h-[var(--kol-ctl-xs)]', sm: 'h-[var(--kol-ctl-sm)]', md: 'h-[var(--kol-ctl-md)]', lg: 'h-[var(--kol-ctl-lg)]' }
const ROW = { xs: `kol-control-xs ${ROW_PAD.xs} ${ROW_H.xs}`, sm: `kol-control-sm ${ROW_PAD.sm} ${ROW_H.sm}`, md: `kol-control-md ${ROW_PAD.md} ${ROW_H.md}`, lg: `kol-control-lg ${ROW_PAD.lg} ${ROW_H.lg}` }

const LEGACY_VARIANTS = { default: 'primary', subtle: 'primary', minimal: 'outline' }

function DropdownField({ size, tone, value, options = [], onChange, menu, ariaLabel, align = 'left', className = '', variant, accent, ...rest }) { // eslint-disable-line no-unused-vars
  const ref = useRef(null)
  const [open, setOpen] = useState(false)
  const outlined = !['primary', 'grey'].includes(tone)
  const xs = size === 'xs'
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
        data-accent={accent === 'secondary' ? accent : undefined}
        onClick={() => (open ? close() : setOpen(true))}
        onKeyDown={(e) => {
          if (!['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(e.key)) return
          e.preventDefault(); e.stopPropagation()
          if (e.key !== 'ArrowUp') setOpen(true)
        }}
        className={`kol-dd-field kol-dd--kolbox${outlined ? ' kol-dd-field--outlined' : ''}${outlined && open ? ' is-open' : ''}${!outlined && !xs ? ' kol-dd-field--filled' : ''} relative flex min-w-0 cursor-pointer items-center disabled:cursor-default disabled:opacity-40 ${xs ? 'h-[var(--kol-dd-field-xs-h,var(--kol-ctl-xs))] bg-transparent' : 'h-[var(--kol-dd-field-h,var(--kol-ctl-sm))]'} text-left outline-none ${outlined ? (xs ? 'gap-0.5 border pr-[3px] pl-[7px]' : 'gap-2 border px-2') : 'gap-1 pr-1 pl-3 focus-visible:outline-1'} ${className}`}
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
        accent={accent}
        aria-label={ariaLabel}
        minWidth={ref.current?.offsetWidth}
      />}
    </>
  )
}

const Dropdown = ({ fused, ...props }) => ((fused ?? true) ? <DropdownOn {...props} /> : <DropdownField {...props} />)

const DropdownOn = ({
  options = [],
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
  accent,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  const triggerRef = useRef(null)
  const [scale, setScale] = useState(1)
  const [inPanel, setInPanel] = useState(false)
  useLayoutEffect(() => {
    if (!isOpen || !triggerRef.current) return
    const laid = triggerRef.current.offsetWidth
    const s = laid ? triggerRef.current.getBoundingClientRect().width / laid : 1
    setScale(Math.abs(s - 1) > 0.01 ? s : 1)
    setInPanel(!!triggerRef.current.closest('.kol-hw-panel'))
  }, [isOpen])

  const resolvedSize = size || 'sm'

  if (variant === 'raised') { variant = undefined; tone = 'primary' }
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
    resolvedVariant === 'grey' ? 'kol-dd-trigger--grey' : resolvedVariant === 'raised' ? 'kol-dd-trigger--raised' : resolvedVariant && `kol-btn-${resolvedVariant}`,
    `kol-btn-${resolvedSize}`,
    'kol-dd-trigger',
    iconOnly && 'kol-btn-icon kol-dd-trigger--icon',
    isOpen && 'kol-dd-trigger--open',
    toneClass(tone),
  ].filter(Boolean).join(' ')

  const trig = ({ props }) => (
      <button
        ref={triggerRef}
        {...props}
        type="button"
        className={triggerCls}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={ariaLabel ? [ariaLabel, currentOption?.label].filter((t) => typeof t === 'string' && t).join(', ') : undefined}
        data-state={isOpen ? 'open' : 'closed'}
      >
        {iconOnly ? (
          typeof iconOnly === 'string'
            ? <IconLoader name={iconOnly} size={glyphSize(resolvedSize, true)} />
            : iconOnly
        ) : (
          <>
            <span className="kol-dd-label">
              <span>{currentOption?.label}</span>
              {choices.map((option) => (
                <span key={option.value} className="kol-dd-ghost" aria-hidden="true">
                  {option.label}
                </span>
              ))}
              {multiple && <span className="kol-dd-ghost" aria-hidden="true">{label}</span>}
            </span>
            <IconLoader name="chevron-down" size={indicatorSize(resolvedSize)} className="kol-dd-caret" />
          </>
        )}
        {triggerAdornment}
      </button>
  )

  const headingCls = `${resolvedSize === 'xs' ? 'kol-mono-8' : 'kol-helper-12'} ${ROW_H[resolvedSize] ?? ROW_H.sm} ${ROW_PAD[resolvedSize] ?? ROW_PAD.sm} flex shrink-0 items-center text-meta`
  const items = options.map((option, i) => {
    if (option?.divider) return { divider: true, key: `divider-${i}` }
    if (option?.heading) return { heading: option.heading, key: `heading-${i}` }
    const isActive = multiple ? picked.has(option.value) : option.value === currentOption?.value
    return {
      key: option.value,
      hover: false,
      size: resolvedSize,
      rowClass: ROW[resolvedSize] ?? ROW.sm,
      height: rowHeight,
      onPointerEnter: onOptionHover ? () => reportHover(option.value) : undefined,
      onPointerLeave: onOptionHover ? () => reportHover(null) : undefined,
      onClick: () => handleSelect(option),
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
      role="listbox"
      open={isOpen}
      onOpenChange={setIsOpen}
      stayOpen={stayOpen}
      closeOnSelect={!multiple}
      rootClassName={`kol-dd-root relative inline-flex align-top ${className}`}
      accent={accent}
      trigger={trig}
      panelClassName={`${resolvedVariant ? `kol-dd-panel--${resolvedVariant}` : ''} ${toneClass(tone)} ${inPanel ? 'kol-hw-panel' : ''}`.replace(/\s+/g, ' ').trim()}
      panelStyle={{
        '--kol-dd-max-rows': maxRows ?? 10,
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

export default Dropdown
