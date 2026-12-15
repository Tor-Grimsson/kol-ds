import { useState } from 'react'
import { MediaTile, FileIcon } from '@kolkrabbi/kol-component'

export const stage = 'md'
export const variants = ['default', 'pick']

const SWATCHES = [['Logo', '#E74C3C'], ['Mark', '#3C8CE7'], ['Wordmark', '#22C55E'], ['Disabled', '#999999']]

function PickPreview() {
  const [picked, setPicked] = useState('Logo')
  const [name, c] = SWATCHES[0]
  return (
    <div className="grid w-full max-w-lg grid-cols-4 gap-2">
      <MediaTile variant="pick" name={name} selected={picked === name} onClick={() => setPicked(name)}
        preview={<span className="block size-full" style={{ background: c }} />} />
    </div>
  )
}

function PickExamples() {
  const [picked, setPicked] = useState('Logo')
  return (
    <div className="grid w-full max-w-lg grid-cols-4 gap-2">
      {SWATCHES.slice(1).map(([name, c]) => (
        <MediaTile key={name} variant="pick" name={name} selected={picked === name} disabled={name === 'Disabled'} onClick={() => setPicked(name)}
          preview={<span className="block size-full" style={{ background: c }} />} />
      ))}
      <MediaTile variant="pick" aspect="16/9" aria-label="Slide 3" name="3" onClick={() => setPicked('3')} selected={picked === '3'}
        preview={<span className="block size-full" style={{ background: SWATCHES[0][1] }} />} />
      <MediaTile variant="pick" aspect="3/2" nameWrap name="Line swell, a caption on two lines" onClick={() => setPicked('swell')} selected={picked === 'swell'}
        preview={<span className="block size-full" style={{ background: SWATCHES[1][1] }} />} />
      <MediaTile variant="pick" nameInside name="Ag" className="w-10" onClick={() => setPicked('Ag')} selected={picked === 'Ag'} />
      <MediaTile variant="pick" nameInside name="A" className="w-16" onClick={() => setPicked('A')} selected={picked === 'A'}
        preview={<span className="text-2xl leading-none text-fg">A</span>} />
    </div>
  )
}

const files = [['notes.md', 'md'], ['data.json', 'json'], ['voice.wav', 'wav']]

export default function MediaTilePreview({ variant = 'default' }) {
  const [picked, setPicked] = useState('notes.md')
  if (variant === 'pick') return <PickPreview />
  const [name, ext] = files[0]
  return (
    <div className="grid grid-cols-3 gap-4 w-full max-w-lg">
      <MediaTile name={name} selected={picked === name} onClick={() => setPicked(name)}
        preview={<FileIcon ext={ext} glyph={ext === 'wav' ? 'music-note' : ext === 'json' ? 'code' : undefined} className="w-[56%]" />} />
    </div>
  )
}

export function examples({ variant = 'default' }) {
  const [picked, setPicked] = useState('notes.md')
  if (variant === 'pick') return <PickExamples />
  return (
    <div className="grid grid-cols-3 gap-4 w-full max-w-lg">
      {files.slice(1).map(([name, ext]) => (
        <MediaTile key={name} name={name} selected={picked === name} onClick={() => setPicked(name)}
          preview={<FileIcon ext={ext} glyph={ext === 'wav' ? 'music-note' : ext === 'json' ? 'code' : undefined} className="w-[56%]" />} />
      ))}
    </div>
  )
}
