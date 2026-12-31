import { useState } from 'react'
import { Button, FileRow, LabeledControlSection, RowPickGroup } from '@kolkrabbi/kol-component'

export const title = 'RowPickGroup, a reference row'
export const text = 'A row with no pick of its own, as a FileRow, goes in a `RowPickGroup` to be picked.'

export default function Example() {
  const [files, setFiles] = useState(['logo-mark.svg', 'logo-type.svg'])
  const [picked, setPicked] = useState('logo-mark.svg')
  return (
    <div className="w-60" data-rail="right">
      <LabeledControlSection variant="editor" label="Reference">
        {files.map((file) => (
          <RowPickGroup key={file} selected={picked === file} onSelect={() => setPicked(file)}>
            <ul>
              <FileRow flush size="xl" tree={false} name={file}
                thumb={<span className="flex size-12 shrink-0 items-center justify-center bg-surface-on-primary"><span className="size-7 rounded-full bg-surface-primary" /></span>}
                actions={<Button iconOnly="minus" aria-label={`Remove ${file}`} onClick={() => setFiles((list) => list.filter((f) => f !== file))} />} />
            </ul>
          </RowPickGroup>
        ))}
      </LabeledControlSection>
    </div>
  )
}
