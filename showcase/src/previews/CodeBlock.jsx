import { CodeBlock } from '@kolkrabbi/kol-component'

export const stage = 'lg'

export const sizes = ['sm', 'md']

export default function CodeBlockPreview({ size = 'md' }) {
  return (
    <CodeBlock language="jsx" size={size}>{`import { Button } from '@kolkrabbi/kol-component'

export default function Save() {
  return <Button variant="accent">Save changes</Button>
}`}</CodeBlock>
  )
}
