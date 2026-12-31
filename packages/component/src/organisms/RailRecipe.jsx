import { useState } from 'react'
import Rail from './Rail.jsx'
import StatusBar from './StatusBar.jsx'

/* taxonomy-ok: organism, a docked Rail with its header, body and StatusBar foot */
/**
 * RailRecipe: The type lab's Code rail. the type lab's Code rail, from kol-fxr's `typelab/views/CodeEditor.jsx` (kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 3.10): beside the canvas at its right edge, full height, the letter's recipe with its
 * line numbers. The header is Write's Code header (the file's name, Live or Edited at the right), the foot Write's status
 * bar. Edits are kept as a draft here and not parsed; a new `name` drops the draft. It holds no recipe: the app hands in
 * the letter's `name` and its `recipe` text, regenerated live. Sized by the host's RailResize, it may shrink, so its body
 * scrolls sideways.
 */

const TOKEN = /("[^"]*")|(-?\d+(?:\.\d+)?)|([A-Za-z_][\w.]*)(?=\s*[:(])/g

function highlight(line) {
  const out = []
  let at = 0
  for (const m of line.matchAll(TOKEN)) {
    if (m.index > at) out.push(line.slice(at, m.index))
    const cls = m[1] ? 'text-oq-64' : m[2] ? 'text-surface-on-primary' : 'text-accent-primary'
    out.push(<span key={m.index} className={cls}>{m[0]}</span>)
    at = m.index + m[0].length
  }
  out.push(line.slice(at))
  return out
}

export default function RailRecipe({ name, recipe }) {
  const [draft, setDraft] = useState(null)
  const [base, setBase] = useState(name)
  if (base !== name) { setBase(name); setDraft(null) }
  const text = draft ?? recipe
  const lines = text.split('\n')
  const font = 'font-[family-name:var(--kol-type-text-font,var(--kol-font-family-mono))] text-[14px] mobile:text-[16px] leading-[22px] whitespace-pre'

  return (
    <Rail mode="docked" side="right" aria-label="Code" className="max-w-full pt-6 text-surface-on-primary"
      header={(
        <header data-code-editor-head className="flex items-baseline justify-between px-14 pb-4.5">
          <p className="font-[family-name:var(--kol-type-text-font,var(--kol-font-family-mono))] text-[12px] leading-3 font-medium uppercase tracking-wider text-oq-64">{name}.recipe</p>
          <p className="text-[11px] leading-[15px] text-oq-64">{draft == null ? 'Live' : 'Edited'}</p>
        </header>
      )}
      footer={(
        <div className="-my-3 -mr-2 -ml-4 mobile:-mx-(--kol-phone-margin)" data-recipe-status>
          <StatusBar variant="page" left={draft == null ? 'Recipe live, follows the parameters' : 'Edited, the recipe is not parsed yet'} />
        </div>
      )}>
      <div data-code-body className="flex min-h-full overflow-x-auto py-5">
        <div aria-hidden className={`${font} select-none pl-6 pr-5 text-right text-oq-64`}>{lines.map((_, i) => <div key={i}>{i + 1}</div>)}</div>
        <div className="relative min-w-0 flex-1 pr-6">
          <pre aria-hidden className={`${font} m-0 text-surface-on-primary`}>{lines.map((l, i) => <div key={i}>{l ? highlight(l) : ' '}</div>)}</pre>
          <textarea data-recipe spellCheck={false} value={text} onChange={(e) => setDraft(e.target.value)}
            className={`${font} absolute inset-0 resize-none overflow-hidden border-0 bg-transparent p-0 pr-6 text-transparent caret-surface-on-primary outline-none`} />
        </div>
      </div>
    </Rail>
  )
}
