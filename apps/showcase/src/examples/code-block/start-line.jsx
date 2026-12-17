import { CodeBlock } from '@kolkrabbi/kol-component'

export const title = 'Start line'
export const text = 'A piece out of a longer file keeps its own numbers with `startLine`.'

const CODE = `  const save = () => {
    onSave(name.trim())
    close()
  }`

export default function CodeBlockStartLine() {
  return <div className="w-full max-w-lg [&>*]:m-0"><CodeBlock numbers startLine={42} filename="Rename.jsx" language="jsx" code={CODE} /></div>
}
