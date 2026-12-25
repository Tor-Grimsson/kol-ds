// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=621-76685
// source=packages/framework/src/website/TakeoverMenu.jsx
// component=TakeoverMenu
import figma from 'figma'

// `phone` is not read: the breakpoint, not a prop

export default {
  example: figma.code`<TakeoverMenu open={open} onClose={close} logomark={logomark} name={name} navItems={navItems} lines={lines} blurb={blurb} social={social} />`,
  imports: ["import { TakeoverMenu } from \"@kolkrabbi/kol-framework\""],
  id: 'TakeoverMenu',
}
