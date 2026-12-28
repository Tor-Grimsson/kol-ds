import { copyText } from '../utilities/clipboard.js'
import { useLayoutEffect, useRef, useState } from 'react'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'
import { IconLoader } from '@kolkrabbi/kol-icons'
import ButtonBase from '../atoms/ButtonBase.jsx'
import Button from '../atoms/Button.jsx'
import useScrollFade from '../hooks/useScrollFade.js'

/**
 * CodeBlock: Code in color. Code in color (One Dark). With a `filename` it has a header: the file's icon and name, and wrap, download
 * and copy at the right. Without one, the same buttons float at the top right on hover and on focus. Long lines scroll
 * until Wrap turns them. Line numbers and the + and − of a diff are never copied.
 *
 * @param {string}                          [code]             the code; it can also be the children
 * @param {string}                          [language='text']  the language to color it by
 * @param {string}                          [filename]         the name in the header; set, the header shows
 * @param {Object}                          [value]            `{ code, language, filename }` in one, as a CMS gives it
 * @param {'sm'|'md'}                       [size='md']        the size of the box and the text
 * @param {'default'|'error'|'terminal'}    [variant]          `error` in the error color; `terminal` draws a terminal's colors from its escape codes
 * @param {boolean}                         [numbers=false]    numbers each line
 * @param {number}                          [startLine=1]      the first line's number
 * @param {Object}                          [lines]            marks by line number: `{ 3: 'highlighted', 5: 'added', 6: 'removed' }`
 * @param {boolean}                         [wrap=false]       long lines turn at the edge; Wrap in the buttons toggles it
 * @param {number}                          [maxHeight]        a cap in px; the code scrolls inside it and fades at the cut edges
 * @param {boolean|number}                  [fold=true]        over 12 lines, or the number given, the code fades out under Show more; a press slides it open. A number folds beside `maxHeight` too, which is then the height it opens to
 * @param {string}                          [foldLabel]        names the button in place of Show more; the code then opens once and stays open
 * @param {boolean}                         [copy=true]        the copy button
 * @param {boolean}                         [actions=true]     wrap and download beside copy
 * @param {boolean}                         [bare=false]       no box; the page around it draws one
 */

const syntaxTheme = (whiteSpace) => ({
  ...oneDark,
  'pre[class*="language-"]': {
    ...oneDark['pre[class*="language-"]'],
    background: 'transparent', fontFamily: 'var(--kol-font-family-mono)', margin: 0, padding: 0, fontSize: 'inherit', lineHeight: '1.6', textShadow: 'none', letterSpacing: '0',
    overflow: 'visible', border: 'none', borderRadius: 0, color: 'var(--kol-codeblock-ink, var(--kol-fg-80))',
  },
  'code[class*="language-"]': {
    ...oneDark['code[class*="language-"]'],
    background: 'transparent', fontFamily: 'var(--kol-font-family-mono)', fontSize: 'inherit', textShadow: 'none', letterSpacing: '0',
    textDecoration: 'none', display: 'block', borderRadius: 0, border: 'none', whiteSpace, color: 'var(--kol-codeblock-ink, var(--kol-fg-80))',
  },
  comment: { ...oneDark.comment, fontStyle: 'normal' },
  linenumber: { color: 'var(--kol-fg-meta)' },
})

const PRISM_NAME = { zsh: 'bash', sh: 'bash', shell: 'bash', 'c++': 'cpp', js: 'javascript', ts: 'typescript', md: 'markdown' }
const ENDING = { javascript: 'js', js: 'js', jsx: 'jsx', typescript: 'ts', ts: 'ts', tsx: 'tsx', python: 'py', bash: 'sh', sh: 'sh', zsh: 'zsh', shell: 'sh', css: 'css', html: 'html', json: 'json', yaml: 'yaml', markdown: 'md', md: 'md', go: 'go', rust: 'rs', cpp: 'cpp', 'c++': 'cpp', text: 'txt' }
const ICON = { markdown: 'file-markdown', md: 'file-markdown', bash: 'file-terminal', sh: 'file-terminal', zsh: 'file-terminal', shell: 'file-terminal', text: 'file-text', svg: 'file-svg' }
const FOLD = 12

const ANSI = ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white']
// eslint-disable-next-line no-control-regex
const ESC = /\u001b\[([\d;]*)m/g
function ansiLine(line) {
  const out = []
  let at = 0
  let style = {}
  for (const m of line.matchAll(ESC)) {
    if (m.index > at) out.push({ text: line.slice(at, m.index), style })
    at = m.index + m[0].length
    for (const n of (m[1] || '0').split(';').map(Number)) {
      if (n === 0) style = {}
      else if (n === 1) style = { ...style, bold: true }
      else if (n >= 30 && n <= 37) style = { ...style, color: ANSI[n - 30] }
      else if (n >= 90 && n <= 97) style = { ...style, color: ANSI[n - 90] }
      else if (n === 39) style = { ...style, color: undefined }
    }
  }
  if (at < line.length) out.push({ text: line.slice(at), style })
  return out
}
const stripAnsi = (s) => s.replace(ESC, '')

function Btn({ label, icon, pressed, onClick }) {
  return (
    <ButtonBase type="button" aria-label={label} title={label} aria-pressed={pressed} onClick={onClick} className="kol-codeblock-btn">
      <IconLoader name={icon} size={16} />
    </ButtonBase>
  )
}

function CodeBlockDefault({ children, code: codeProp, language: languageProp, filename: filenameProp, value, bare = false, size = 'md', variant = 'default', copy = true, actions = true, fold = true, foldLabel, numbers = false, startLine = 1, lines: marks, wrap: wrapProp = false, maxHeight }) {
  const raw = String(value?.code ?? codeProp ?? children ?? '')
  const terminal = variant === 'terminal'
  const code = terminal ? stripAnsi(raw) : raw
  const language = value?.language ?? languageProp ?? 'text'
  const filename = value?.filename ?? filenameProp
  const all = raw.split('\n')
  const rows = typeof fold === 'number' ? fold : FOLD
  const long = Boolean(fold) && (!maxHeight || typeof fold === 'number') && all.length > rows
  const once = long && Boolean(foldLabel)
  const [open, setOpen] = useState(false)
  const [full, setFull] = useState(null)
  const [wrap, setWrap] = useState(wrapProp)
  const scroller = useRef(null)
  useScrollFade(scroller, Boolean(maxHeight) && !long)
  const whiteSpace = wrap ? 'pre-wrap' : 'pre'
  const shown = long && !open && full == null ? all.slice(0, rows + 2).join('\n') : raw
  useLayoutEffect(() => {
    if (long) scroller.current.scrollTo(0, 0)
  }, [raw, open, long])
  useLayoutEffect(() => {
    const el = scroller.current
    if (!long || !open) return undefined
    const read = () => {
      const { paddingTop, paddingBottom } = getComputedStyle(el)
      setFull(Math.ceil(el.firstElementChild.getBoundingClientRect().height + parseFloat(paddingTop) + parseFloat(paddingBottom)))
    }
    read()
    const ro = new ResizeObserver(read)
    ro.observe(el.firstElementChild)
    return () => ro.disconnect()
  }, [long, open])

  const download = () => {
    const name = filename || `code.${ENDING[language] ?? 'txt'}`
    const url = URL.createObjectURL(new Blob([code], { type: 'text/plain' }))
    const a = Object.assign(document.createElement('a'), { href: url, download: name })
    a.click()
    URL.revokeObjectURL(url)
  }
  const buttons = (actions || copy) && (
    <div className="kol-codeblock-actions flex items-center gap-1">
      {actions && <Btn label="Wrap long lines" icon="corner-down-left" pressed={wrap} onClick={() => setWrap(!wrap)} />}
      {actions && <Btn label="Download" icon="download" onClick={download} />}
      {copy && <Button variant="ghost" iconOnly="copy" confirmIcon="check" aria-label="Copy to clipboard" onClick={() => copyText(code)} className="kol-codeblock-btn" />}
    </div>
  )

  const lineClass = (n) => (marks?.[n] ? `kol-codeblock-line kol-codeblock-line--${marks[n]}` : 'kol-codeblock-line')
  const body = terminal ? (
    <div className="kol-codeblock-terminal" style={{ whiteSpace }}>
      {shown.split('\n').map((line, i) => (
        <div key={i} className={lineClass(startLine + i)}>
          {numbers && <span className="kol-codeblock-num" aria-hidden="true">{startLine + i}</span>}
          {ansiLine(line).map((part, j) => <span key={j} data-ansi={part.style.color} className={part.style.bold ? 'font-bold' : undefined}>{part.text}</span>)}
          {line === '' && '\n'}
        </div>
      ))}
    </div>
  ) : (
    <SyntaxHighlighter
      language={PRISM_NAME[language] ?? language}
      style={syntaxTheme(whiteSpace)}
      showLineNumbers
      startingLineNumber={startLine}
      lineNumberStyle={numbers ? { minWidth: '2ch', paddingRight: '3ch', boxSizing: 'content-box', textAlign: 'right', fontStyle: 'normal', color: 'var(--kol-fg-meta)', userSelect: 'none' } : { display: 'none' }}
      customStyle={{ margin: 0, padding: 0, background: 'transparent', whiteSpace, wordBreak: wrap ? 'break-word' : 'normal', overflow: 'visible', height: 'auto', maxHeight: 'none' }}
      wrapLines
      wrapLongLines={wrap}
      PreTag="div"
      lineProps={(n) => ({ className: lineClass(n), style: { display: 'block' } })}
    >
      {shown}
    </SyntaxHighlighter>
  )

  const slide = 'duration-300 ease-(--kol-ease-house) motion-reduce:transition-none'
  const folded = `calc(var(--kol-codeblock-pad) + ${rows * (terminal ? 1.6 : 1.5)}em + 28px)`
  const height = open && full != null ? Math.min(full, maxHeight ?? full) : folded
  const foldClass = !long ? '' : ` transition-[height,mask-position] ${slide} [mask-image:linear-gradient(black_calc(100%_-_100px),transparent_calc(100%_-_40px))] [mask-size:100%_200%] ${open ? '[mask-position:top]' : '[mask-position:bottom]'} ${open && maxHeight ? 'overflow-y-auto' : 'overflow-y-hidden'}${once ? '' : ' pb-[calc(var(--kol-codeblock-pad)*2_+_24px)]'}`

  return (
    <div className={bare ? '' : 'kol-codeblock-wrapper'}>
      <div className={`kol-codeblock kol-codeblock--${size}${bare ? ' kol-codeblock--bare' : ''}${variant !== 'default' ? ` kol-codeblock--${variant}` : ''}`}>
        {filename && (
          <div className="kol-codeblock-header">
            <span className="flex min-w-0 items-center gap-2">
              <IconLoader name={ICON[language] ?? 'file-code'} size={16} className="shrink-0 text-oq-48" />
              <span className="kol-codeblock-filename truncate">{filename}</span>
            </span>
            {buttons}
          </div>
        )}
        <div ref={scroller} className={`kol-codeblock-body scrollbar-none${maxHeight && !long ? ' kol-scroll-fade overflow-y-auto' : ''}${foldClass}`} style={long ? { height } : maxHeight ? { maxHeight } : undefined} tabIndex={maxHeight || !wrap ? 0 : undefined}>
          {body}
        </div>
        {long && (
          <div className={`kol-codeblock-footer pointer-events-none absolute inset-x-0 bottom-0 pb-(--kol-codeblock-pad) transition-[opacity,visibility] ${slide} ${once && open ? 'invisible opacity-0' : ''}`}>
            <Button variant="text" iconLeft="chevron-down" aria-expanded={open} className="pointer-events-auto [--kol-btn-tone-fg:var(--kol-surface-on-primary)]" onClick={() => setOpen(!open)}>{foldLabel ?? (open ? 'Show less' : 'Show more')}</Button>
          </div>
        )}
        {!filename && buttons && <div className={`kol-codeblock-float${once ? ` transition-[opacity,visibility] ${slide} ${open ? 'opacity-100' : 'invisible opacity-0'}` : ''}`}>{buttons}</div>}
      </div>
    </div>
  )
}

export default function CodeBlock({ header, dark, ...props }) { // eslint-disable-line no-unused-vars
  return <CodeBlockDefault {...props} />
}
