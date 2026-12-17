import { useEffect, useRef, useState } from 'react'
import { toneClass } from '../utilities/tone.js'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { glyphSize } from '../hooks/glyphLadders.js'
import Input from '../atoms/Input.jsx'
import Kbd from '../atoms/Kbd.jsx'
import ButtonBase from '../atoms/ButtonBase.jsx'

/**
 * SearchInput — The field you search with.
 *
 * @param {string}     [value='']               the text
 * @param {Function}   [onChange]               called with the event on every key; without it the field only opens something, through `onClick`
 * @param {Function}   [onClear]                shows an x while there is text, and is called by it
 * @param {string}     [placeholder='Search…']  the words shown while it is empty
 * @param {'xs'|'md'}  [size='xs']              24 for menus, windows and rails; 32 for the main search of a page
 * @param {string}     [shortcutHint]           a shortcut shown at the end while it is empty, such as ⌘K
 * @param {Function}   [onBack]                 puts a back arrow where the search icon is
 * @param {string}     [backLabel='Back']       the name of the back arrow
 * @param {boolean}    [expanding=false]        an icon button that opens into the field
 * @param {boolean}    [open]                   open or not, when `expanding`
 * @param {Function}   [onOpenChange]           `(open) => void`, when `expanding`
 * @param {number}     [expandedWidth=280]      the width when open
 * @param {string}     [triggerLabel='Open search']  the name of the icon button
 * @param {string}     [className]              extra classes
 */
export default function SearchInput({
  value = '',
  onChange,
  placeholder = 'Search…',
  onClear,
  shortcutHint,
  size = 'xs',
  text = true,
  tone = 'default',
  expanding = false,
  open,
  onOpenChange,
  expandedWidth = 280,
  iconSize,
  fieldHeight,
  triggerLabel = 'Open search',
  onBack,
  backLabel = 'Back',
  className = '',
  ...inputProps
}) {
  const [internalOpen, setInternalOpen] = useState(false)
  const inputRef = useRef(null)
  const isOpen = open !== undefined ? open : internalOpen
  const setOpen = (next) => {
    if (open === undefined) setInternalOpen(next)
    onOpenChange?.(next)
  }

  useEffect(() => {
    if (expanding && isOpen) inputRef.current?.focus()
  }, [expanding, isOpen])

  const square = `var(--kol-btn-h, var(--kol-size-${['xs', 'sm', 'md', 'lg'].includes(size) ? size : 'xs'}))`
  const fieldH = fieldHeight ?? square

  const [glyphIn, setGlyphIn] = useState(!open)
  useEffect(() => {
    if (!expanding) return undefined
    if (isOpen) { setGlyphIn(false); return undefined }
    const t = setTimeout(() => setGlyphIn(true), 520)
    return () => clearTimeout(t)
  }, [expanding, isOpen])

  const shellRef = useRef(null)
  useEffect(() => {
    if (!expanding || !isOpen) return undefined
    const away = (e) => { if (shellRef.current && !shellRef.current.contains(e.target) && !inputRef.current?.value) setOpen(false) }
    const esc = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', away)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('mousedown', away)
      document.removeEventListener('keydown', esc)
    }
  }, [expanding, isOpen])

  if (expanding) {
    return (
      <div
        ref={shellRef}
        className={`kol-expand ${size === 'md' || size === 'lg' ? 'kol-expand--md' : ''} flex items-center rounded-[var(--kol-expand-r,9999px)] ${isOpen ? `kol-expand--open ${toneClass(tone)}` : ''} ${className}`.replace(/\s+/g, ' ').trim()}
        style={{ height: isOpen ? fieldH : square, width: isOpen ? expandedWidth : square }}
      >
        {glyphIn && !isOpen && (
          <ButtonBase
            className="kol-expand-trigger flex items-center justify-center rounded-[var(--kol-expand-trigger-r,9999px)] flex-shrink-0 border-0 transition-colors"
            style={{ width: square, height: square }}
            onClick={() => setOpen(true)}
            aria-label={triggerLabel}
            aria-expanded={false}
          >
            <IconLoader name="search" size={iconSize ?? glyphSize(size, true)} />
          </ButtonBase>
        )}
        {isOpen && (
          <input
            ref={inputRef}
            type="search"
            value={value ?? ''}
            onChange={onChange}
            readOnly={!onChange || undefined}
            placeholder={placeholder}
            spellCheck={false}
            className={`bg-transparent outline-none flex-1 text-oq-80 caret-current px-4 min-w-0 appearance-none [&::-webkit-search-cancel-button]:hidden`}
            onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); setOpen(false) } }}
            {...inputProps}
          />
        )}
      </div>
    )
  }
  const main = size === 'md' || size === 'lg'
  return (
    <Input
      type="search"
      text={text}
      size={main ? 'md' : 'xs'}
      preset={main ? 'rail' : undefined}
      tone={tone}
      value={value ?? ''}
      onChange={onChange}
      placeholder={placeholder}
      onClear={onClear}
      iconLeft={onBack ? undefined : 'search'}
      slotLeft={onBack && (
        <ButtonBase aria-label={backLabel} onMouseDown={(e) => e.preventDefault()} onClick={onBack} className="flex shrink-0 items-center text-oq-64 transition-colors [--kol-press-hover-fg:var(--kol-oq-96)]">
          <IconLoader name="arrow-left" size={16} />
        </ButtonBase>
      )}
      slotRight={shortcutHint && !value && (shortcutHint.startsWith('⌘') ? <Kbd size="sm" icon="command">{shortcutHint.slice(1)}</Kbd> : <Kbd size="sm">{shortcutHint}</Kbd>)}
      className={`kol-search-field${inputProps.onClick && !onChange ? ' cursor-pointer [&_input]:cursor-pointer' : ''} ${className}`.trim()}
      {...inputProps}
    />
  )
}
