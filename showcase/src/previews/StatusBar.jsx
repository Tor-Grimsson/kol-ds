import { useState } from 'react'
import { Button, Dropdown, StatusBar } from '@kolkrabbi/kol-component'

export const stage = 'full'

export const variants = ['default', 'page']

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
        <Dropdown fused={false} tone="primary" size="xs" ariaLabel="Format" value={format} onChange={setFormat} options={FORMATS} />
        <Dropdown fused={false} tone="primary" size="xs" ariaLabel="Language" value={lang} onChange={setLang} options={LANGS} />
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
