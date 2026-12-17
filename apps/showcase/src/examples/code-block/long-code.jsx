import { CodeBlock } from '@kolkrabbi/kol-component'

export const title = 'Show more'
export const text = 'Over 12 lines, the rest folds away behind Show more. Copy still takes all of it. Turn it off with `fold={false}`.'
export const height = 480

const CODE = Array.from({ length: 20 }, (_, i) => `--kol-step-${i + 1}: ${(i + 1) * 4}px;`).join('\n')

export default function CodeBlockLongCode() {
  return <div className="w-full max-w-lg [&>*]:m-0"><CodeBlock filename="steps.css" language="css" code={CODE} /></div>
}
