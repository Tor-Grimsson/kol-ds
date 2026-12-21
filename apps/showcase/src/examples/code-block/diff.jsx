import { CodeBlock, LabeledControl } from '@kolkrabbi/kol-component'

export const title = 'Diff'
export const text = 'Lines added and removed, with a + or − as well as a tint. The marks are never copied.'

const CODE = `<LabeledControl size="md" label="Email" description="Only for the receipt.">
  <LabeledControl label="Email">
  <Input type="email" />
</LabeledControl>`

export default function Example() {
  return <div className="w-full max-w-lg [&>*]:m-0"><CodeBlock lines={{ 2: 'added', 3: 'removed', 5: 'added' }} filename="Form.jsx" language="jsx" code={CODE} /></div>
}
