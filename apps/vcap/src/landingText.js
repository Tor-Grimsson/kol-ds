import { REFERENCE } from './reference/index.js'

export const SETUP = [
  ['install', `
1. unzip the downloaded archive
2. open \`chrome://extensions\`, toggle *developer mode* on, click **load unpacked**, and select the unzipped \`vcap/\` folder
3. open \`chrome://extensions/shortcuts\` and confirm the hotkey is set (default \`⌘⇧V\` on mac, \`ctrl⇧V\` elsewhere)`],
  ['source', `
- github: [github.com/Tor-Grimsson/kol-vcap](https://github.com/Tor-Grimsson/kol-vcap)
- issues, pull requests, and feature discussion live on the repo
- console reference: \`vcap.help()\` inside any devtools console after install`],
]

export const SETTINGS = [
  ['quickstart', REFERENCE.quickstart],
  ['api', REFERENCE.api],
  ['options', REFERENCE.options],
  ['hotkey', `
default binding: \`⌘⇧V\` on mac, \`ctrl⇧V\` elsewhere.

rebinding lives in chrome's native shortcut manager — it's authoritative, so vcap doesn't try to reimplement it. paste \`chrome://extensions/shortcuts\` into the address bar (chrome-scheme urls can't be linked from web pages) and edit the binding there.`],
  ['recipes', REFERENCE.recipes],
  ['notes', `${REFERENCE.notes.trim()}
- the extension's own options page (chrome extensions → vcap → details → extension options) adds live panels the static site can't: defaults form, capabilities probe, recording history.`],
]

export const LINKS = [
  ['links', `
### [vcap](https://vcap.kolkrabbi.io) [vcap.kolkrabbi.io]

the landing page you're on. hosted on vercel, packages the extension into a versioned zip on every deploy.

### [github](https://github.com/Tor-Grimsson/kol-vcap) [github.com/Tor-Grimsson/kol-vcap]

source. issues, pull requests, release tags.

### [kolkrabbi](https://kolkrabbi.io) [kolkrabbi.io]

kolkrabbi vinnustofa — the studio behind vcap and the rest of the kol- toolchain.

### [contact](mailto:kolkrabbi@kolkrabbi.io) [kolkrabbi@kolkrabbi.io]

questions, bugs, feature ideas. direct line.`],
]
