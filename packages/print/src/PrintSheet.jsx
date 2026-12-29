import { useLayoutEffect, useRef } from 'react'
import { A4Page } from '@kolkrabbi/kol-component'

const HOST = ':host{all:initial;display:block;zoom:0.6665}.sheet{width:1190px;height:1684px;overflow:hidden}[data-logo]{cursor:pointer}[contenteditable]{cursor:text;outline:none}[data-f]:empty{display:inline-block;min-width:80px}'

/**
 * PrintSheet: one sheet of the engine's HTML on an A4Page, in a shadow root so the page around it changes nothing on it.
 * With `hands` its lines are edited where they stand and its logo is pressed.
 */
export default function PrintSheet({ html, css, version, label, hands }) {
  const host = useRef(null)
  const live = useRef(hands)
  live.current = hands
  useLayoutEffect(() => {
    const root = host.current.shadowRoot ?? host.current.attachShadow({ mode: 'open' })
    root.innerHTML = `<style>${css}${HOST}</style>${html}`
    if (!live.current) return undefined
    for (const el of root.querySelectorAll('[data-e], [data-f]')) { el.contentEditable = 'plaintext-only'; el.spellcheck = false }
    return undefined
  }, [html, css, version])
  useLayoutEffect(() => {
    if (!live.current) return undefined
    const root = host.current.shadowRoot
    const line = (e) => e.target.closest?.('[data-e], [data-f]')
    const logo = (e) => e.target.closest?.('[data-logo]')
    const on = {
      focusin: (e) => line(e) && live.current.start(line(e)),
      focusout: (e) => line(e) && live.current.end(),
      input: (e) => line(e) && live.current.write(line(e)),
      click: (e) => logo(e) && live.current.logo(logo(e)),
      keydown: (e) => {
        if (logo(e) && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); live.current.logo(logo(e)); return }
        if (!line(e)) return
        if (!e.metaKey && !e.ctrlKey) e.stopPropagation()
        if (e.key === 'Escape') { e.preventDefault(); live.current.undo(); line(e).blur() }
        else if (e.key === 'Enter' && !line(e).closest('pre')) { e.preventDefault(); line(e).blur() }
      },
    }
    Object.entries(on).forEach(([k, f]) => root.addEventListener(k, f))
    return () => Object.entries(on).forEach(([k, f]) => root.removeEventListener(k, f))
  }, [])
  return <A4Page margin={0} label={label}><div ref={host} data-print-sheet /></A4Page>
}
