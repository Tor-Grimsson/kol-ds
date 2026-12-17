import { CodeBlock } from '@kolkrabbi/kol-component'

export const text = 'The whole header on real code: the file and its name, then wrap, download and copy.'
export const height = 480

const CODE = `import { useState } from 'react'
import { Button, Field, FieldLabel, Input } from '@kolkrabbi/kol-component'

export default function Rename({ file, onSave }) {
  const [name, setName] = useState(file.name)
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSave(name) }}>
      <Field>
        <FieldLabel>Name</FieldLabel>
        <Input size="md" value={name} onChange={(e) => setName(e.target.value)} />
      </Field>
      <Button type="submit" size="md" tone="inverted">Save</Button>
    </form>
  )
}`

export default function CodeBlockOverview() {
  return <div className="w-full max-w-lg [&>*]:m-0"><CodeBlock numbers filename="Rename.jsx" language="jsx" code={CODE} fold={false} /></div>
}
