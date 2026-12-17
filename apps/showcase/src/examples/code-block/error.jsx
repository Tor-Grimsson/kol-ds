import { CodeBlock } from '@kolkrabbi/kol-component'

export const title = 'Error'
export const text = 'With `variant="error"` it reads in the error color.'

const CODE = `TypeError: Cannot read properties of undefined (reading 'name')
    at Rename (Rename.jsx:6:28)
    at renderWithHooks (react-dom.js:11548:26)`

export default function CodeBlockError() {
  return <div className="w-full max-w-lg [&>*]:m-0"><CodeBlock variant="error" filename="Console" language="text" code={CODE} /></div>
}
