import { CodeBlock } from '@kolkrabbi/kol-component'

export const title = 'A file tree'
export const fill = true
export const text = 'Text in `language="text"` keeps its spacing and is not colored; the file name names it.'
export const height = 384

const CODE = `kol-ds-ui
├── apps
│   ├── showcase
│   └── tools
├── packages
│   ├── component
│   │   └── src
│   │       ├── atoms
│   │       └── molecules
│   └── theme
└── public`

export default function CodeBlockFileTree() {
  return <div className="min-w-0 flex-1 self-stretch bg-(--kol-codeblock-bg)"><CodeBlock bare fold={false} filename="tree" language="text" code={CODE} /></div>
}
