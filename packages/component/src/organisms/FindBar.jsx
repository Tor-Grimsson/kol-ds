import Input from '../atoms/Input.jsx'
import Button from '../atoms/Button.jsx'

/**
 * FindBar — find and replace over a document, one bar across its top (Folio's FindBar, 2026-11-22). It holds no
 * document state: the host keeps the query, the replacement, the count and match case, and does the finding.
 *
 * The find field takes focus when the bar mounts. In either field Enter is the next match, Shift+Enter the previous;
 * Escape anywhere in the bar closes it. Chrome in kol-theme `.kol-find-bar`, its line `--kol-find-bar-line` (kolbox the one edge).
 *
 *   <FindBar query={q} onQueryChange={setQ} replacement={r} onReplacementChange={setR} count="3 found"
 *     onPrev={prev} onNext={next} onReplace={one} onReplaceAll={all} matchCase={mc} onMatchCase={setMc} onClose={close} />
 *
 * ONE BAR (plan-2026-11-29-one-set-fold W3 run 2): 48 high on the rail ground, the line under it, Input md (the rail's search)
 * and Buttons, the theme's look on each.
 * @param {'kolbox'|'folio'} [variant] - accepted and nothing (on the retirement ledger). Folio's own bar (56 in, arrow
 *   glyphs, Folio's Input and Buttons) went to `_tmp/2026-11-29-one-set-fold/FindBar.pre-w3b.jsx`
 * @param {string} query - The find field's text
 * @param {(value: string) => void} onQueryChange
 * @param {string} replacement - The replace field's text
 * @param {(value: string) => void} onReplacementChange
 * @param {ReactNode} [count] - What the find matched, as the host words it ("3 found", "none")
 * @param {() => void} onPrev - The previous match
 * @param {() => void} onNext - The next match
 * @param {() => void} onReplace - Replace the current match
 * @param {() => void} onReplaceAll - Replace every match
 * @param {boolean} matchCase
 * @param {(on: boolean) => void} onMatchCase
 * @param {() => void} onClose
 * @param {string} [className] - Extra classes on the bar
 */
export default function FindBar({ variant, query, // eslint-disable-line no-unused-vars
   onQueryChange, replacement, onReplacementChange, count, onPrev, onNext, onReplace, onReplaceAll, matchCase, onMatchCase, onClose, className = '' }) {
  /* Enter steps only from a field, so a focused button still presses on Enter */
  const onKeyDown = (e) => {
    if (e.key === 'Escape') { e.preventDefault(); onClose?.() }
    if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); e.shiftKey ? onPrev?.() : onNext?.() }
  }

  /* the rail header's 48 and its insets (12 in, 8 at the end), the rail's search field (Input md) and kolbox's own find's
     buttons; Folio's order and words */
  return (
    <div className={`kol-find-bar flex h-12 shrink-0 items-center gap-2 border-b pr-2 pl-3 ${className}`.trim()} onKeyDown={onKeyDown}>
      <Input size="md" iconLeft="search" autoFocus aria-label="Find" placeholder="Find" value={query} onChange={(e) => onQueryChange(e.target.value)} className="w-60" />
      <span className="kol-find-bar-count kol-ui-row w-16 shrink-0 tabular-nums">{count}</span>
      <Button iconOnly="chevron-up" aria-label="Previous match" onClick={onPrev} />
      <Button iconOnly="chevron-down" aria-label="Next match" onClick={onNext} />
      <Button tone="ghost" pressed={Boolean(matchCase)} aria-label="Match case" onClick={() => onMatchCase(!matchCase)}>Aa</Button>
      <span className="kol-find-bar-rule mx-2 h-5 w-px shrink-0" />
      <Input size="md" iconLeft="arrow-right" aria-label="Replace with" placeholder="Replace with" value={replacement} onChange={(e) => onReplacementChange(e.target.value)} className="w-60" />
      <Button onClick={onReplace}>Replace</Button>
      <Button onClick={onReplaceAll}>Replace all</Button>
      <Button iconOnly="x" aria-label="Close find" onClick={onClose} className="ml-auto" />
    </div>
  )
}
