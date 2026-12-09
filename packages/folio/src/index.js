/* @kolkrabbi/kol-folio: the library, the reader and the writer over one client the host passes in (client.js has the
   contract). */
export { default as Folio } from './Folio.jsx'
/* the writer's rich-text page, toolbar, ruler and windows, for any writer (kol-fxr's Write draws it, its engine as props) */
export { default as Rich, withFonts, withoutFonts, lorem, LOREM_SENTENCE, LOREM_PARAGRAPH, LOREM_WRAP, CANVASES, groundOf, paperTheme } from './Rich.jsx'
/* the writer's chrome that needs no library: the menus as data, the tool row and its More, the command list */
export { menuItems, barMenus, mainMenus, ToolRow, CommandPalette } from './ToolRow.jsx'
/* the writer itself is `@kolkrabbi/kol-folio/writer` (plan-2026-12-09-fxr-forks-home 2.2), its own entry so a host loads
   it, and CodeMirror with it, only when it opens; the host sets its router, library, menus and frame here (host.js has
   the fields), the client its data. Folio's own page is FolioWrite.jsx */
export { setWriterHost } from './host.js'
export { setClient } from './client.js'
export { ago, useSettings, setSettings, useSKey } from './settings.js'
