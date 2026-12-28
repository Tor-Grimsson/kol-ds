import { CodeBlock } from '@kolkrabbi/kol-component'
import APP from '../App.jsx?raw'

/** What a `block name` fence in a page of Docs draws. `scripts/validate-app-pages.mjs` reads the names here. */
export const BLOCKS = {
  host: () => <CodeBlock language="jsx" filename="apps/folio/src/App.jsx" code={APP.trimEnd()} />,
}
