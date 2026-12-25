// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=233-11503
// source=packages/component/src/utilities/Popover.jsx
// component=PopoverPanel
import figma from 'figma'

// float is a theme (a kol-color mode) since 2026-12-02, no longer a property
const variant = "default"

export default {
  example: variant === 'float'
    ? figma.code`<PopoverPanel popover={popover} panel={false} className="kol-menu-panel kol-menu-panel--float">{children}</PopoverPanel>`
    : figma.code`<PopoverPanel popover={popover}>{children}</PopoverPanel>`,
  imports: ["import { PopoverPanel, usePopover } from \"@kolkrabbi/kol-component\""],
  id: 'PopoverPanel',
}
