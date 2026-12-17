import { CodeBlock } from '@kolkrabbi/kol-component'

export const title = 'Wrap'
export const text = 'Long lines scroll sideways. `wrap` turns them at the edge, and the Wrap button toggles it.'

const CODE = `node scripts/export-prints.mjs --sizes sm,md,lg --quality 86 --format avif,webp --out public/prints --clean`

export default function CodeBlockWrap() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-4 [&_.kol-codeblock-wrapper]:m-0">
      <CodeBlock filename="Scrolls" language="bash" code={CODE} />
      <CodeBlock wrap filename="Wraps" language="bash" code={CODE} />
    </div>
  )
}
