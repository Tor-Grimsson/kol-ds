import { useState } from 'react'
import { Button, MediaViewer } from '@kolkrabbi/kol-component'

export const title = 'Quick Look over files'
export const text = 'MediaViewer with variant="window" opens the window over a list of files; the arrows in its header step through them.'

const FILES = [
  { key: 'tt-01.jpg', size: 284113, contentType: 'image/jpeg', url: '/samples/photos/tt-01.jpg' },
  { key: 'softforms.mp4', size: 8410230, contentType: 'video/mp4', url: '/samples/media/softforms.mp4' },
  { key: 'casino.mp3', size: 3120442, contentType: 'audio/mpeg', url: '/samples/media/casino.mp3' },
]

export default function Example() {
  const [index, setIndex] = useState(null)
  return (
    <>
      <Button variant="outline" size="md" iconLeft="eye-on" onClick={() => setIndex(0)}>Quick Look</Button>
      <MediaViewer variant="window" files={FILES} index={index} onIndex={setIndex} onClose={() => setIndex(null)} />
    </>
  )
}
