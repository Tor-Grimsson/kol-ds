import { useEffect, useRef, useState } from 'react'
import { Button, Menu } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { PhoneButton, PhoneWindowRail } from '@kolkrabbi/kol-shell'

const SANS = 'font-[family-name:var(--kol-font-family-sans)]'

function useVisible() {
  const read = () => { const v = window.visualViewport; return { top: v?.offsetTop ?? 0, height: v?.height ?? innerHeight, keys: !!v && innerHeight - v.height > 120 } }
  const [at, setAt] = useState(read)
  useEffect(() => {
    const v = window.visualViewport
    if (!v) return undefined
    const on = () => setAt(read())
    v.addEventListener('resize', on); v.addEventListener('scroll', on)
    return () => { v.removeEventListener('resize', on); v.removeEventListener('scroll', on) }
  }, [])
  return at
}

function Name({ value, onRename }) {
  const [draft, setDraft] = useState(null)
  const end = (keep) => { if (keep && draft?.trim() && draft.trim() !== value) onRename(draft.trim()); setDraft(null) }
  return (
    <input aria-label="File name" value={draft ?? value} enterKeyHint="done" autoCapitalize="off" autoCorrect="off" spellCheck={false}
      onFocus={(e) => { setDraft(value); const el = e.target; requestAnimationFrame(() => el.setSelectionRange(0, value.replace(/\.\w+$/, '').length)) }}
      onChange={(e) => setDraft(e.target.value)} onBlur={() => end(true)}
      onKeyDown={(e) => { if (e.key === 'Enter') e.target.blur(); if (e.key === 'Escape') { setDraft(null); requestAnimationFrame(() => e.target.blur()) } }}
      className="w-full min-w-0 truncate bg-transparent p-0 text-(length:--kol-phone-title) leading-(--kol-phone-title-lh) [font-weight:var(--kol-phone-weight-strong)] outline-none" />
  )
}

const Press = ({ icon, label, text, on, disabled, onClick }) => (
  <button type="button" aria-label={label} aria-pressed={on == null ? undefined : !!on} disabled={disabled} onMouseDown={(e) => e.preventDefault()} onClick={onClick}
    className={`flex h-(--kol-ctl) min-w-9 flex-1 items-center justify-center rounded-full outline-none disabled:opacity-40 mobile:md:max-w-14 ${on ? 'bg-accent-primary text-accent-on-primary' : 'active:bg-(--kol-fg-08)'}`}>
    {icon ? <IconLoader name={icon} size={20} /> : <span className="text-(length:--kol-phone-title) leading-none [font-weight:var(--kol-phone-weight-strong)]">{text}</span>}
  </button>
)

function TextTools({ marks = [], styles = [], onImage, onDraw, onUndo, onRedo, canUndo, canRedo, keys }) {
  const [text, setText] = useState(false)
  const at = useRef(null)
  const [open, setOpen] = useState(false)
  return (
    <div role="toolbar" aria-label={text ? 'Text' : 'Tools'} className={`shrink-0 bg-surface-secondary ${keys ? '' : 'pb-(--kol-safe-bottom)'}`} data-writer-tools>
      <div className="flex h-12 items-center px-2">
        {text ? <>
          <Press icon="arrow-left" label="Back to the tools" onClick={() => setText(false)} />
          {marks.map((m) => <Press key={m.label} icon={m.icon} text={m.text} label={m.label} on={!!m.on} onClick={m.run} />)}
        </> : <>
          {marks.length > 0 && <Press text="Aa" label="Text" onClick={() => setText(true)} />}
          {styles.length > 0 && <span ref={at} className="flex min-w-9 flex-1 mobile:md:max-w-14"><Press icon="heading" label="Paragraph style" onClick={() => setOpen(true)} /></span>}
          {onImage && <Press icon="image" label="Image" onClick={onImage} />}
          {onDraw && <Press icon="pen-scribble" label="Drawing" onClick={onDraw} />}
          <Press icon="undo" label="Undo" disabled={canUndo === false} onClick={onUndo} />
          <Press icon="redo" label="Redo" disabled={canRedo === false} onClick={onRedo} />
        </>}
      </div>
      <Menu aria-label="Paragraph style" anchor={at} open={open} onClose={() => setOpen(false)} onSelect={(r) => r.run?.()} size="lg" groups={[styles]} />
    </div>
  )
}

/**
 * WriterPhone: the writer on mobile. The way back, the name, one button between Read and Edit, and More; then the text with
 * the whole screen. In Edit one row of tools stands over the keyboard. What More opens stands in the rail.
 *
 * @param {string}    name        the file's name; a press edits it
 * @param {Function}  onRename    `(text)`
 * @param {ReactNode} [status]    the line under the name
 * @param {Function}  onBack
 * @param {boolean}   reading
 * @param {Function}  onReading   `(reading)`
 * @param {Array}     more        the More menu's groups
 * @param {Object}    tools       the row's `{ marks, styles, onImage, onDraw, onUndo, onRedo }`
 * @param {Object}    [rail]      what is open in the rail, `{ title, content, onClose }`
 * @param {ReactNode} children    the text, to read or to edit
 */
export default function WriterPhone({ name, onRename, status, onBack, reading, onReading, more, tools, rail, children }) {
  const at = useRef(null)
  const [open, setOpen] = useState(false)
  const { top, height, keys } = useVisible()
  return (
    <div data-density="phone" data-writer-phone style={{ top, height }} className={`fixed inset-x-0 z-45 flex flex-col pr-(--kol-phone-rail-w) bg-surface-primary text-surface-on-primary ${SANS}`}>
      <header className="flex h-[calc(var(--kol-safe-top)+var(--kol-phone-top))] shrink-0 items-center gap-1 px-1 pt-(--kol-safe-top)">
        <PhoneButton icon="arrow-left" label="Back" onClick={onBack} />
        <span className="flex min-w-0 flex-1 flex-col">
          <Name value={name} onRename={onRename} />
          <span role="status" className="truncate text-(length:--kol-phone-text-2) leading-4 text-oq-64">{status}</span>
        </span>
        <Button variant="primary" onClick={() => onReading(!reading)}>{reading ? 'Edit' : 'Read'}</Button>
        <PhoneButton ref={at} icon="more" label="More" aria-expanded={open} onClick={() => setOpen((o) => !o)} />
      </header>
      {children}
      {!reading && <TextTools {...tools} keys={keys} />}
      <Menu aria-label="More" anchor={at} open={open} onClose={() => setOpen(false)} onSelect={(r) => r.run?.()} size="lg" groups={more} beside={false} />
      {rail && <PhoneWindowRail title={rail.title} onClose={rail.onClose}>{rail.content}</PhoneWindowRail>}
    </div>
  )
}
