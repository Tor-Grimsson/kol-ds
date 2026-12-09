/* @kolkrabbi/kol-folio: the library, the reader and the writer over one client the host passes in (client.js has the
   contract). */
export { default as Folio } from './Folio.jsx'
/* the writer's rich-text page, toolbar, ruler and windows, for any writer (kol-fxr's Write draws it, its engine as props) */
export { default as Rich, withFonts, withoutFonts, lorem, LOREM_SENTENCE, LOREM_PARAGRAPH, LOREM_WRAP, CANVASES, groundOf, paperTheme } from './Rich.jsx'
/* the writer's chrome that needs no library: the menus as data, the tool row and its More, the command list */
export { menuItems, barMenus, ToolRow, CommandPalette } from './ToolRow.jsx'
