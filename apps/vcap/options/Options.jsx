import MarkdownBody from '@kolkrabbi/kol-framework/src/MarkdownBody.jsx'
import ReaderPage from '@kolkrabbi/kol-shell/src/ReaderPage.jsx'
import { REFERENCE, sectionsText, tocOf } from '../src/reference/index.js'
import { Capabilities, Defaults, History, Hotkey } from './live.jsx'

const SECTIONS = [
  ['quickstart', REFERENCE.quickstart],
  ['api', REFERENCE.api],
  ['options', REFERENCE.options],
  ['defaults', `
applied to every \`vcap.start()\` call that omits these options. per-page overrides via \`vcap.config()\` still apply on top.

\`\`\`block defaults
\`\`\``],
  ['hotkey', `
\`\`\`block hotkey
\`\`\``],
  ['capabilities', `
what your browser supports right now.

\`\`\`block capabilities
\`\`\``],
  ['recipes', REFERENCE.recipes],
  ['history', `
last 50 recordings. stored locally, never transmitted.

\`\`\`block history
\`\`\``],
  ['notes', REFERENCE.notes],
]
const SOURCE = sectionsText(SECTIONS, '\\> ')
const TOC = tocOf(SECTIONS)
const BLOCKS = { defaults: Defaults, hotkey: Hotkey, capabilities: Capabilities, history: History }

export default function Options() {
  return (
    <div className="flex h-dvh flex-col bg-surface-primary text-surface-on-primary mobile:overflow-y-auto">
      <ReaderPage title="vcap" lede="skinless tab recording, driven from the devtools console." meta={`v${chrome.runtime.getManifest().version}`} toc={TOC}>
        <MarkdownBody variant="docs" source={SOURCE} blocks={BLOCKS} />
      </ReaderPage>
    </div>
  )
}
