import { CodeBlock } from '@kolkrabbi/kol-component'

export const title = 'Height'
export const text = 'Cap it with `maxHeight`; the code scrolls inside and fades at the edge it is cut.'
export const height = 384

const CODE = Array.from({ length: 24 }, (_, i) => `--kol-step-${i + 1}: ${(i + 1) * 4}px;`).join('\n')

export default function CodeBlockHeight() {
  return <div className="w-full max-w-lg [&>*]:m-0"><CodeBlock maxHeight={200} filename="steps.css" language="css" code={CODE} /></div>
}
