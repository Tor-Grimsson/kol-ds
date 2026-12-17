import { useRef, useState } from 'react'
import { Avatar, Button, Field, FieldLabel } from '@kolkrabbi/kol-component'

export const title = 'Upload'
export const text = 'The picture beside its Upload button, in a Field.'

export default function AvatarUpload() {
  const file = useRef(null)
  const [src, setSrc] = useState(null)
  const pick = (e) => { const f = e.target.files?.[0]; e.target.value = ''; if (f) setSrc(URL.createObjectURL(f)) }
  return (
    <Field>
      <FieldLabel>Picture</FieldLabel>
      <div className="flex items-center gap-4">
        <Avatar initial="N" src={src ?? undefined} alt="Nora" size="md" />
        <Button size="md" onClick={() => file.current?.click()}>Upload</Button>
        <input ref={file} type="file" accept="image/*" className="hidden" onChange={pick} />
      </div>
    </Field>
  )
}
