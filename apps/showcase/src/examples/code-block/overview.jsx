import { CodeBlock, LabeledControl } from '@kolkrabbi/kol-component'

export const text = 'The whole header on real code: the file and its name, then wrap, download and copy.'
export const height = 480

const CODE = `import { useState } from 'react'
import { Button, Input } from '@kolkrabbi/kol-component'

export default function Example({ file, onSave }) {
  const [name, setName] = useState(file.name)
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSave(name) }}>
      <LabeledControl size="md" label="Name">
        <Input size="md" value={name} onChange={(e) => setName(e.target.value)} />
      </LabeledControl>
      <Button type="submit" size="md" variant="inverse">Save</Button>
    </form>
  )
}`

export default function CodeBlockOverview() {
  return <div className="w-full max-w-lg [&>*]:m-0"><CodeBlock numbers filename="Rename.jsx" language="jsx" code={CODE} fold={false} /></div>
}
