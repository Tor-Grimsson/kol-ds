import { useEffect, useRef, useState } from 'react'

/**
 * The terminal's nano-style editor: the file fills the terminal, Ctrl+S saves and leaves, Esc leaves without
 * saving (after asking once when there are changes). `done(text)` on save, `done(null)` on leave.
 */
export function TerminalEditor({ name, text, done }) {
  const [value, setValue] = useState(text)
  const [warn, setWarn] = useState(false)
  const area = useRef(null)
  useEffect(() => { const t = setTimeout(() => area.current?.focus(), 30); return () => clearTimeout(t) }, [])
  const keys = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.code === 'KeyS') { e.preventDefault(); e.stopPropagation(); done(value); return }
    if (e.key === 'Escape') {
      e.preventDefault(); e.stopPropagation()
      if (value !== text && !warn) { setWarn(true); return }
      done(null)
    }
  }
  const lines = value.split('\n').length
  return (
    <section className="kol-terminal-edit" aria-label={`Editing ${name}`} data-terminal-edit>
      <p className="kol-terminal-dim px-4 pt-2">edit {name}{value !== text ? ' *' : ''}</p>
      <textarea ref={area} value={value} onChange={(e) => { setValue(e.target.value); setWarn(false) }} onKeyDown={keys}
        spellCheck={false} aria-label={name} data-command />
      <p className="kol-terminal-dim px-4 pb-2">
        {warn ? 'not saved. Esc again leaves without saving, Ctrl+S saves' : `Ctrl+S save and leave   Esc leave   ${lines} lines, ${value.length} characters`}
      </p>
    </section>
  )
}

export function TerminalScreen({ text }) {
  return <pre className="kol-terminal-screen" aria-live="off" data-terminal-screen>{text}</pre>
}
