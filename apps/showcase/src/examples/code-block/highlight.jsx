import { CodeBlock } from '@kolkrabbi/kol-component'

export const title = 'Marked lines'
export const text = 'Mark the lines worth reading with `lines`.'

const CODE = `:root {
  --kol-size-sm: 24px;
  --kol-size-md: 32px;
  --kol-size-lg: 40px;
}`

export default function CodeBlockHighlight() {
  return <div className="w-full max-w-lg [&>*]:m-0"><CodeBlock numbers lines={{ 3: 'highlighted' }} filename="sizes.css" language="css" code={CODE} /></div>
}
