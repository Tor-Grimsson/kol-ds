import { CodeBlock } from '@kolkrabbi/kol-component'

export const stage = 'lg'

/* Size rides the toolbar picker. */
export const sizes = ['sm', 'md']

export const variants = ['default', 'header']

export default function CodeBlockPreview({ variant = 'default', size = 'md' }) {
  /* header (Folio's fenced code, a plain prop since plan-2026-11-29-one-set-fold W5): the language and Copy over oneLight on its code ground */
  if (variant === 'header') return <div data-reader-theme="light" className="w-full bg-[var(--kol-reader-paper)] p-6 leading-[1.21] text-[var(--kol-reader-ink)] [font-family:var(--kol-font-family-float)]"><CodeBlock header language="jsx" code={`import { Button } from '@kolkrabbi/kol-component'\n\nexport default function Save() {\n  return <Button tone="primary">Save changes</Button>\n}`} /></div>
  return (
    <CodeBlock language="jsx" size={size}>{`import { Button } from '@kolkrabbi/kol-component'

export default function Save() {
  return <Button tone="primary">Save changes</Button>
}`}</CodeBlock>
  )
}
