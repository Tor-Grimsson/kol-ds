import { CodeBlock } from '@kolkrabbi/kol-component'

export const title = 'Line numbers'
export const text = 'With `numbers` each line is numbered. The numbers are never copied.'
export const height = 384

const CODE = `{
  "name": "prints",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "vite build"
  }
}`

export default function CodeBlockLineNumbers() {
  return <div className="w-full max-w-lg [&>*]:m-0"><CodeBlock numbers filename="package.json" language="json" code={CODE} /></div>
}
