import { CodeBlock } from '@kolkrabbi/kol-component'

export const title = 'Small'
export const text = 'With `size="sm"` the text is 12, for a rail or a tooltip.'

export default function CodeBlockSmallCode() {
  return <div className="w-full max-w-xs [&>*]:m-0"><CodeBlock size="sm" language="bash" code="pnpm add @kolkrabbi/kol-theme" /></div>
}
