import { CodeBlock } from '@kolkrabbi/kol-component'

export const title = 'Floating buttons'
export const text = 'Without a header the buttons float at the top right. They show on hover and on Tab, and always on a touch screen.'

const CODE = `git clone kolkrabbi/kol-ds-ui
cd kol-ds-ui
pnpm install
pnpm --filter showcase dev`

export default function CodeBlockFloating() {
  return <div className="w-full max-w-lg [&>*]:m-0"><CodeBlock language="bash" code={CODE} /></div>
}
