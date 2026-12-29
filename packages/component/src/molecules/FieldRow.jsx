import { useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import Input from '../atoms/Input.jsx'
import { usePopover, PopoverPanel } from '../utilities/Popover.jsx'
import { useOneMenu } from './Menu.jsx'
import MenuDropdown from './MenuDropdown.jsx'
import OptionRow from './OptionRow.jsx'

/**
 * FieldRow: One labelled field in a record. one labeled field row in a record surface (lobby: RecordManager).
 * Label column left, control right; `type` picks the control:
 *
 *   text   → Input, with an optional hint line under it (the slug's derived URL)
 *   status → StatusChip: interactive Tag opening a listbox in place
 *   select → MenuDropdown
 *   media  → thumbnail + hover-reveal remove ×; empty state offers onPick
 *   file   → filename as a removable Tag (chip taxonomy: interactive → Tag);
 *            empty state offers onPick
 *
 * All labels, option strings and values are authored at the call site: this
 * component bakes no copy and transforms no casing. Media/file `value` is
 * whatever object the consumer's picker returns; FieldRow reads only
 * `.thumb`/`.url` for the image and `.name` for the token, and hands the whole
 * object back through onChange untouched.
 *
 * Without `onChange` a text, status or select field is read-only: its value (a select's option label) shows as
 * text, no input (a read-only CollectionTable, plan-2026-12-13-chess-ui-match 5.1).
 */

export function StatusChip({ value, options = [], onChange, variant = 'neutral', size = 'xs', cycle = false, placeholder, ariaLabel }) {
  const [open, setOpen] = useState(false)
  const popover = usePopover({
    open,
    onOpenChange: setOpen,
    placement: 'bottom-start',
    click: false,
    role: 'listbox',
  })
  useOneMenu(open, () => setOpen(false))
  const norm = options.map((opt) => (typeof opt === 'object' ? opt : { value: opt, label: opt }))
  const activeOpt = norm.find((o) => o.value === value)
  const toneCls = activeOpt?.tone
    ? ` kol-status-chip--${activeOpt.tone}`
    : variant === 'primary' ? ' kol-status-chip--primary' : ''
  if (cycle) {
    const next = norm[(norm.findIndex((o) => o.value === value) + 1) % (norm.length || 1)]
    return (
      <button
        type="button"
        aria-label={ariaLabel}
        className={`kol-status-chip${toneCls} kol-mono-12 inline-flex items-center gap-2 rounded-full border-0 px-2 py-0.5 cursor-pointer`}
        onClick={() => next && onChange?.(next.value)}
      >
        {activeOpt?.label ?? placeholder ?? value}
      </button>
    )
  }
  const chip = (interactive) => (
    <button
      type="button"
      disabled={!interactive || undefined}
      aria-expanded={interactive ? open : undefined}
      className={`kol-status-chip${toneCls} kol-mono-12 inline-flex items-center gap-2 rounded-full border-0 px-2 py-0.5${interactive ? ' cursor-pointer' : ''}`}
      onClick={interactive ? () => setOpen((o) => !o) : undefined}
    >
      {activeOpt?.label ?? value}
      {interactive && (
        <span
          className={`inline-flex shrink-0 kol-motion-turn${open ? ' rotate-180' : ''}`}
          aria-hidden="true"
        >
          <IconLoader name="chevron-down" size={10} />
        </span>
      )}
    </button>
  )
  return (
    <>
      <span ref={popover.refs.setReference} {...popover.getReferenceProps()} className="inline-flex">
        {chip(true)}
      </span>
      <PopoverPanel popover={popover} panel={false} className="kol-menu-panel p-0">
        <div className="px-2 pt-2">{chip(false)}</div>
        <div className="mt-2 border-t border-ui-line" />
        <ul className="flex flex-col p-1 m-0 list-none">
          {norm.map(({ value: val, label }) => {
            return (
              <li key={val}>
                <OptionRow
                  as="button"
                  type="button"
                  role="option"
                  aria-selected={val === value}
                  size="xs"
                  className="w-full"
                  onClick={() => {
                    onChange?.(val)
                    setOpen(false)
                  }}
                  leading={<span className="inline-flex w-4 justify-center">{val === value && <IconLoader name="check" size={12} />}</span>}
                  label={label}
                />
              </li>
            )
          })}
        </ul>
      </PopoverPanel>
    </>
  )
}

const THUMB_CLS = 'h-18 w-34 rounded object-cover bg-ui-field'

export default function FieldRow({
  label,
  type = 'text',
  value,
  onChange,
  options = [],
  hint,
  onPick,
  placeholder,
  disabled = false,
}) {
  const mediaEmpty = (
    <button
      type="button"
      aria-label={label}
      disabled={disabled || !onPick}
      onClick={onPick}
      className="flex h-18 w-34 items-center justify-center rounded border-0 bg-ui-field text-oq-64 transition-colors duration-150 enabled:cursor-pointer enabled:hover:text-emphasis disabled:opacity-60"
    >
      <IconLoader name="plus" size={16} />
    </button>
  )
  const fileEmpty = (
    <button
      type="button"
      aria-label={label}
      disabled={disabled || !onPick}
      onClick={onPick}
      className="kol-control kol-control--filled kol-control-xs kol-mono-12 w-full text-left text-meta enabled:cursor-pointer disabled:opacity-60"
    >
      Choose File...
    </button>
  )

  let control = null
  const readOnly = !onChange && (type === 'text' || type === 'status' || type === 'select')
  if (readOnly) {
    const opt = options.map((o) => (typeof o === 'object' ? o : { value: o, label: o })).find((o) => o.value === value)
    control = <span className="kol-mono-12 text-body break-words">{opt?.label ?? value ?? 'None'}</span>
  } else if (type === 'text') {
    control = (
      <Input
        size="xs"
        value={value ?? ''}
        onChange={(e) => onChange?.(e?.target ? e.target.value : e)}
        placeholder={placeholder}
        disabled={disabled}
        className="w-full"
      />
    )
  } else if (type === 'status') {
    control = <StatusChip value={value} options={options} onChange={onChange} />
  } else if (type === 'select') {
    control = <MenuDropdown options={options} value={value} onChange={onChange} className="w-full" />
  } else if (type === 'media') {
    control = value ? (
      <span className="relative inline-flex">
        <img src={value.thumb ?? value.url} alt={value.name ?? ''} className={THUMB_CLS} />
        {onChange && (
          <button
            type="button"
            aria-label={label}
            onClick={() => onChange(null)}
            className="absolute top-1 right-1 inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full border-0 kol-overlay-scrim text-white"
          >
            <IconLoader name="x" size={10} />
          </button>
        )}
      </span>
    ) : mediaEmpty
  } else if (type === 'file') {
    control = value ? (
      <span className="kol-control kol-control--filled kol-control-xs kol-mono-12 flex w-full items-center gap-2">
        <span className="min-w-0 flex-1 truncate">{value.name ?? value}</span>
        {onChange && (
          <button
            type="button"
            aria-label={label}
            onClick={() => onChange(null)}
            className="inline-flex shrink-0 cursor-pointer border-0 bg-transparent p-0 text-oq-64 hover:text-emphasis"
          >
            <IconLoader name="x" size={12} />
          </button>
        )}
      </span>
    ) : fileEmpty
  }

  return (
    <div className="kol-field-row items-center gap-x-6 py-3 border-b border-ui-line">
      <div className={`kol-mono-12 text-emphasis${type === 'media' ? ' self-start pt-1' : ''}`}>{label}</div>
      <div className="min-w-0">{control}</div>
      {hint != null && (
        <div className="col-start-2 kol-helper-12 text-meta pt-2 truncate leading-normal">{hint}</div>
      )}
    </div>
  )
}
