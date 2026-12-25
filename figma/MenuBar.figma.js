// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-18687
// source=packages/shell/src/MenuBar.jsx
// component=MenuBar
import figma from 'figma'

// state=open is the File menu open on its Export submenu; the menus are data
export default {
  example: figma.code`<MenuBar app="FXR" menus={menus} end={[{ label: 'Help', items: helpItems }]} />`,
  imports: ["import { MenuBar } from \"@kolkrabbi/kol-shell\""],
  id: 'MenuBar',
}
