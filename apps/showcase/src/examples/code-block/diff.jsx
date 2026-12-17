import { CodeBlock } from '@kolkrabbi/kol-component'

export const title = 'Diff'
export const text = 'Lines added and removed, with a + or − as well as a tint. The marks are never copied.'

const CODE = `<Field>
  <FieldLabel>Email</FieldLabel>
  <LabeledControl label="Email">
  <Input type="email" />
  <FieldDescription>Only for the receipt.</FieldDescription>
</Field>`

export default function CodeBlockDiff() {
  return <div className="w-full max-w-lg [&>*]:m-0"><CodeBlock lines={{ 2: 'added', 3: 'removed', 5: 'added' }} filename="Form.jsx" language="jsx" code={CODE} /></div>
}
