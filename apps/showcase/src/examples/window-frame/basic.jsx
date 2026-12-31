import { useState } from 'react'
import { Button, Input, LabeledControl, WindowFrame } from '@kolkrabbi/kol-component'
import { Opens } from '../../samples/windows.jsx'

export default function Example() {
  const [name, setName] = useState('Harbour')
  return (
    <Opens label="Open the window">
      {(close) => (
        <WindowFrame title="Export" kind="Frame" onClose={close}
          output={{ title: 'Preview', src: '/samples/photos/tt-01.jpg', alt: 'Harbour', fit: 'cover', caption: '1 file' }}
          footer={<><Button onClick={close}>Cancel</Button><Button variant="accent" onClick={close}>Export</Button></>}>
          <LabeledControl label="Name"><Input className="w-full" aria-label="Name" value={name} onChange={(e) => setName(e.target.value)} /></LabeledControl>
        </WindowFrame>
      )}
    </Opens>
  )
}
