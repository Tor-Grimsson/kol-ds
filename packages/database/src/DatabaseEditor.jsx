import { useEffect, useRef } from 'react'
import { Prec, StateEffect } from '@codemirror/state'
import { EditorView, tooltips } from '@codemirror/view'
import { autocompletion } from '@codemirror/autocomplete'
import { CodeCell } from '@kolkrabbi/kol-component'
import { completionsOf, opensList } from './core/complete.js'

const look = Prec.highest(EditorView.theme({
  '.cm-scroller': { fontFamily: 'var(--kol-font-family-sans)' },
  '.cm-content': { fontFamily: 'var(--kol-font-family-mono)' },
  '.cm-gutters': { fontVariantNumeric: 'tabular-nums' },
  '.cm-tooltip.cm-tooltip-autocomplete': {
    border: '1px solid var(--kol-ui-line)', color: 'var(--kol-surface-on-primary)', backgroundColor: 'var(--kol-menu-bg, var(--kol-surface-secondary))', boxShadow: 'var(--kol-menu-shadow, var(--kol-shadow-float))',
  },
  '.cm-tooltip.cm-tooltip-autocomplete > ul': {
    fontFamily: 'var(--kol-font-family-mono)', fontSize: 'var(--kol-menu-row-size, var(--kol-ramp-size-u6))', minWidth: 'var(--kol-popover-w)',
    maxHeight: 'calc(var(--kol-dd-max-rows, 10) * var(--kol-menu-row-h))', scrollSnapType: 'y mandatory',
  },
  '.cm-tooltip.cm-tooltip-autocomplete > ul > li': {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--kol-spacing-4)', padding: '0 var(--kol-menu-row-px)', scrollSnapAlign: 'start',
    fontFamily: 'inherit',
  },
  '.cm-tooltip-autocomplete ul li[aria-selected]': { backgroundColor: 'var(--kol-ui-field-deep)', color: 'var(--kol-surface-on-primary)' },
  '.cm-completionMatchedText': { textDecoration: 'none', color: 'var(--kol-palette-teal)' },
  '.cm-completionDetail': { fontStyle: 'normal', marginLeft: 0, color: 'var(--kol-oq-64)' },
}))

/**
 * DatabaseEditor: A query with line numbers and colours. The columns with their types, the tables and the SQL words complete as you type, and after a comma or a space following SELECT, FROM, WHERE or BY.
 *
 * @param {string}   value       the query
 * @param {Function} onChange    `(text)` on every edit
 * @param {Function} [onRun]     the run key
 * @param {Array}    [tables]    `[{ name, columns: [{ name, type }] }]`, what is completed
 * @param {object}   [editorRef] given `{ insert(text), focus(), view }`
 */
export function DatabaseEditor({ value, onChange, onRun, tables = [], editorRef }) {
  const own = useRef(null)
  const options = useRef([])
  options.current = completionsOf(tables)
  useEffect(() => {
    own.current.view.dispatch({ effects: StateEffect.appendConfig.of([
      autocompletion({
        icons: false,
        tooltipClass: () => 'kol-menu-panel',
        optionClass: () => 'kol-menu-row',
        override: [(context) => {
          const word = context.matchBefore(/\w*/)
          return word.from === word.to && !context.explicit && !opensList(context.state.sliceDoc(0, word.from)) ? null : { from: word.from, options: options.current, validFor: /^\w*$/ }
        }],
      }),
      tooltips({ parent: document.body }),
      look,
    ]) })
    if (!editorRef) return undefined
    editorRef.current = own.current
    return () => { editorRef.current = null }
  }, [editorRef])
  return <CodeCell ref={own} value={value} onChange={onChange} onRun={onRun} minHeight="72px" className="max-h-[40vh] overflow-y-auto" />
}
