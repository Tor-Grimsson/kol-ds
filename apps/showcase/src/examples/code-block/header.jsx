import { CodeBlock } from '@kolkrabbi/kol-component'

export const title = 'Header'
export const text = 'A `filename` puts the header on: the name at the left, the buttons at the right.'

const CODE = `export const sizes = { sm: 24, md: 32, lg: 40 }`

export default function CodeBlockHeader() {
  return <div className="w-full max-w-lg [&>*]:m-0"><CodeBlock filename="sizes.js" language="js" code={CODE} /></div>
}
