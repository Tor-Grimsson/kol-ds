// url=https://www.figma.com/design/n48kE2bJtrFjl7wxst30xH/library--kol-ds-ui?node-id=1143-1260
// source=packages/component/src/atoms/Button.jsx
// component=Button
import figma from 'figma'

// Button float: the same Button with variant="float" (the capsule) — size · content · state + count (TabsRow's badge).
// Color is NOT a property: it is the instance's `tone` variable mode (in code `tone="…"` or a `kol-tone-*` wrapper).
const instance = figma.selectedInstance
const size = instance.getEnum('size', { "sm": "sm", "md": "md", "lg": "lg" })
const content = instance.getEnum('content', { "text": "text", "icon": "icon", "chevron": "chevron" })
const state = instance.getEnum('state', { "rest": "rest", "pressed": "pressed", "disabled": "disabled" })
// the glyph lives in a nested IconLoader (2026-11-07): read its `glyph` swap; a layer name never follows a swap
// layers keep their component's name (LAW 18, 2026-12-02): the glyphs are found by order — the first IconLoader is the
// leading glyph (icon, iconLeft), the last the trailing one (iconRight, trailing)
const loaders = instance.children.filter((c) => c.type === 'INSTANCE' && c.name === 'IconLoader')
const pick = (layer) => (/^(iconRight|trailing)$/.test(layer) ? loaders[loaders.length - 1] : loaders[0])
const glyphOf = (layer, fallback) => {
  const n = pick(layer)
  const s = n && typeof n.getInstanceSwap === 'function' ? n.getInstanceSwap('glyph') : null
  return (s && typeof s.codeConnectId === 'function' && s.codeConnectId()) || fallback
}
const icon = glyphOf('icon', 'search')
const iconLeftOn = instance.getBoolean('iconLeft')
const left = glyphOf('iconLeft', 'search')
const iconRightOn = instance.getBoolean('iconRight')
const right = glyphOf('iconRight', 'chevron-down')
const countOn = instance.getBoolean('count')
const count = countOn ? `<span className="kol-float-ruler ml-0.5 tabular-nums text-fg-64">${instance.getString('countValue')}</span>` : ''
const xs = (state === 'pressed' ? ' pressed' : '') + (state === 'disabled' ? ' disabled' : '')
const xl = (iconLeftOn ? ` iconLeft="${left}"` : '') + (iconRightOn ? ` iconRight="${right}"` : '')
export default {
  // content=chevron: the icon-only chevron whose glyph is the chevron token (RailHeader float's fold, plan-2026-11-12-float-rails-figma 4.2)
  example: content === 'chevron'
    ? figma.code`<Button variant="float" tone="ghost" size="${size}" iconOnly="${glyphOf('icon', 'chevron-up')}" className="[--kol-float-ic:var(--kol-float-chev-${size})]" aria-label="${glyphOf('icon', 'chevron-up')}"${xs} />`
    : content === 'icon'
    ? figma.code`<Button variant="float" size="${size}" iconOnly="${icon}" aria-label="${icon}"${xs} />`
    : figma.code`<Button variant="float" size="${size}"${xl}${xs}>${instance.getString('label')}${count}</Button>`,
  imports: ["import { Button } from \"@kolkrabbi/kol-component\""],
  id: 'ButtonFloat',
}
