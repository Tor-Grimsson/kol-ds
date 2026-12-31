import { useState } from 'react'
import { Button, FileRow, LabeledControlSection } from '@kolkrabbi/kol-component'

export const title = 'FileRow, one picture in a rail'
export const text = '`flush` stands the picture under the section\'s heading and its button at the section\'s end. Nothing lights under the pointer.'

export default function Example() {
  const [file, setFile] = useState('logo-mark.svg')
  return (
    <div className="w-60" data-rail="right">
      <LabeledControlSection variant="rail" label="Reference">
        {file ? (
          <ul>
            <FileRow flush size="xl" tree={false} name={file}
              thumb={<span className="flex size-12 shrink-0 items-center justify-center bg-surface-on-primary"><span className="size-7 rounded-full bg-surface-primary" /></span>}
              actions={<Button iconOnly="minus" aria-label="Remove the reference image" onClick={() => setFile(null)} />} />
          </ul>
        ) : <Button variant="primary" onClick={() => setFile('logo-mark.svg')}>Add a reference image</Button>}
      </LabeledControlSection>
    </div>
  )
}
