import { CodeBlock } from '@kolkrabbi/kol-component'

export const title = 'Plain'
export const text = 'Code and nothing else; the buttons show on hover. Always give the `language`: without it the code is not colored.'

export default function CodeBlockBasic() {
  return <div className="w-full max-w-lg [&>*]:m-0"><CodeBlock language="bash" code="pnpm add @kolkrabbi/kol-component" /></div>
}
