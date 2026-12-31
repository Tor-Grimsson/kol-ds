import { useEffect, useImperativeHandle, useRef } from 'react'
import { EditorView, keymap, lineNumbers, drawSelection, highlightActiveLine, placeholder as hint } from '@codemirror/view'
import { EditorState, Prec } from '@codemirror/state'
import { defaultKeymap, history, historyKeymap } from '@codemirror/commands'
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language'
import { sql } from '@codemirror/lang-sql'
import { tags as t } from '@lezer/highlight'

const LANGUAGES = { sql: () => sql() }

const look = EditorView.theme({
  '&': { color: 'var(--kol-surface-on-primary)', backgroundColor: 'transparent' },
  '&.cm-focused': { outline: 'none' },
  '.cm-scroller': { fontFamily: 'inherit', lineHeight: '1.5' },
  '.cm-content': { caretColor: 'var(--kol-surface-on-primary)', padding: 'var(--kol-codeblock-pad) var(--kol-codeblock-pad) var(--kol-codeblock-pad) 0' },
  '.cm-line': { padding: '0' },
  '.cm-cursor, .cm-dropCursor': { borderLeftColor: 'var(--kol-surface-on-primary)' },
  '.cm-gutters': { backgroundColor: 'transparent', border: 'none', color: 'var(--kol-fg-meta)', paddingLeft: 'var(--kol-codeblock-pad)' },
  '.cm-lineNumbers .cm-gutterElement': { boxSizing: 'content-box', minWidth: '2ch', padding: '0 3ch 0 0' },
  '.cm-activeLine': { backgroundColor: 'var(--kol-ui-field)' },
  '.cm-activeLineGutter': { backgroundColor: 'transparent', color: 'var(--kol-oq-64)' },
  '.cm-selectionBackground, &.cm-focused .cm-selectionBackground, .cm-content ::selection': { backgroundColor: 'var(--kol-accent-tint) !important' },
  '.cm-placeholder': { color: 'var(--kol-oq-48)' },
})

const ink = syntaxHighlighting(HighlightStyle.define([
  { tag: [t.keyword, t.operatorKeyword, t.modifier], color: 'var(--kol-palette-teal)' },
  { tag: [t.string, t.special(t.string)], color: 'var(--kol-palette-orange)' },
  { tag: [t.number, t.bool, t.null], color: 'var(--kol-palette-purple)' },
  { tag: [t.lineComment, t.blockComment], color: 'var(--kol-oq-48)' },
  { tag: [t.operator, t.punctuation, t.paren, t.separator], color: 'var(--kol-oq-64)' },
]))

/**
 * CodeCell: An editable code cell. CodeMirror on CodeBlock's surface: the box wears `.kol-codeblock`, so the ground, the
 * line, the corner, the padding, the number column, the face and the size are CodeBlock's and the two cannot drift.
 * Keywords, strings and numbers take the palette's teal, orange and purple, so it follows light, dark, Default and
 * Kolbox with no theme of its own.
 *
 * @param {string}    value         the code (controlled)
 * @param {Function}  onChange      (next) on every edit
 * @param {Function}  [onRun]       ⌘ + Enter (Ctrl + Enter) runs it
 * @param {'sql'}     [language='sql']
 * @param {'sm'|'md'} [size='md']   the size of the box and the text, as CodeBlock's
 * @param {string}    [placeholder] shown while empty
 * @param {string}    [minHeight='120px']
 * @param {boolean}   [wrap=false]  long lines wrap to the cell's width (a Rail's 240) in place of scrolling
 * @param {object}    [ref]         `{ insert(text), focus(), view }`: `insert` puts text at the cursor
 * @param {string}    [className]
 */
export default function CodeCell({ value, onChange, onRun, language = 'sql', size = 'md', placeholder, minHeight = '120px', wrap = false, ref, className = '' }) {
  const host = useRef(null)
  const view = useRef(null)
  const latest = useRef({})
  latest.current = { onChange, onRun }

  useEffect(() => {
    view.current = new EditorView({
      parent: host.current,
      state: EditorState.create({
        doc: value ?? '',
        extensions: [
          lineNumbers(), history(), drawSelection(), highlightActiveLine(),
          Prec.highest(keymap.of([{ key: 'Mod-Enter', run: () => (latest.current.onRun?.(), true) }])),
          keymap.of([...defaultKeymap, ...historyKeymap]),
          LANGUAGES[language]?.() ?? [], ink, look,
          placeholder ? hint(placeholder) : [],
          wrap ? EditorView.lineWrapping : [],
          EditorView.contentAttributes.of({ 'aria-label': `${language.toUpperCase()} editor` }),
          EditorView.updateListener.of((u) => { if (u.docChanged) latest.current.onChange?.(u.state.doc.toString()) }),
        ],
      }),
    })
    return () => view.current?.destroy()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const v = view.current
    if (v && value !== v.state.doc.toString()) v.dispatch({ changes: { from: 0, to: v.state.doc.length, insert: value ?? '' } })
  }, [value])

  useImperativeHandle(ref, () => ({
    get view() { return view.current },
    focus: () => view.current?.focus(),
    insert: (text) => {
      const v = view.current
      if (!v) return
      const { from, to } = v.state.selection.main
      v.dispatch({ changes: { from, to, insert: text }, selection: { anchor: from + text.length } })
      v.focus()
    },
  }), [])

  return (
    <div
      ref={host}
      className={`kol-code-cell kol-codeblock kol-codeblock--${size} overflow-hidden [&_.cm-editor]:min-h-(--kol-code-cell-min-h) ${className}`.trim()}
      style={{ '--kol-code-cell-min-h': minHeight }}
    />
  )
}
