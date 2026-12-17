import { useState } from 'react'
import { CodeBlock, TabsRow } from '@kolkrabbi/kol-component'

export const title = 'Tabs'
export const text = 'One file for each tab, as an install step reads in three package managers.'

const FILES = { pnpm: 'pnpm add @kolkrabbi/kol-component', npm: 'npm install @kolkrabbi/kol-component', yarn: 'yarn add @kolkrabbi/kol-component' }

export default function CodeBlockTabs() {
  const [tab, setTab] = useState('pnpm')
  return (
    <div className="flex w-full max-w-lg flex-col gap-2 [&_.kol-codeblock-wrapper]:m-0">
      <TabsRow tabs={Object.keys(FILES).map((id) => ({ id, label: id }))} value={tab} onChange={setTab} />
      <CodeBlock language="bash" code={FILES[tab]} />
    </div>
  )
}
