import { useState } from 'react'
import { Button, Dropdown, StatusBar } from '@kolkrabbi/kol-component'

export const stage = 'full'

/* default, and page (kol-fxr's writer's foot, folio's editor 4.2) */
export const variants = ['default', 'page']

/* a document's status bar (Folio on kolbox, 2026-11-22): the counts, then the format, the language, the zoom and the encoding */
const FORMATS = [{ value: 'md', label: 'Markdown' }, { value: 'rich', label: 'Text' }, { value: 'code', label: 'Code' }]
const LANGS = [{ value: 'js', label: 'JavaScript' }, { value: 'css', label: 'CSS' }, { value: 'py', label: 'Python' }]

export default function StatusBarPreview({ variant = 'default' }) {
  const [format, setFormat] = useState('code')
  const [lang, setLang] = useState('js')
  const [zoom, setZoom] = useState(100)
  const left = '212 words      1204 characters      18 lines'
  return (
    <div className="w-full">
      <StatusBar variant={variant === 'page' ? 'page' : undefined} left={left}>
        <Dropdown fused={false} tone="grey" size="xs" ariaLabel="Format" value={format} onChange={setFormat} options={FORMATS} />
        <Dropdown fused={false} tone="grey" size="xs" ariaLabel="Language" value={lang} onChange={setLang} options={LANGS} />
        <span className="flex items-center gap-1">
          <Button iconOnly="minus" aria-label="Zoom out" onClick={() => setZoom((z) => z - 10)} />
          <span className="w-10 text-center tabular-nums">{zoom}%</span>
          <Button iconOnly="plus" aria-label="Zoom in" onClick={() => setZoom((z) => z + 10)} />
        </span>
        <span className="text-oq-64">{'UTF-8      LF'}</span>
      </StatusBar>
    </div>
  )
}
