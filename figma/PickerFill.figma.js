// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-48309
// source=packages/component/src/organisms/PickerFill.jsx
// component=PickerFill
import figma from 'figma'

const instance = figma.selectedInstance
// `header` is not read: drawn from `library`, `title` and `modes`
// `body` is not read: drawn from `kind` and its own object
// `swatches` is not read: a slot of Swatches, the `swatches` list in code
const kind = instance.getEnum('kind', { "solid": '', "gradient": ' kind="Gradient" gradient={gradient}', "pattern": ' kind="Pattern" pattern={pattern}', "image": ' kind="Image" media={media}', "swatches": 'swatches' })
const kinds = instance.getBoolean('kinds') ? ' kinds="all" onKind={setKind}' : ''
const blend = instance.getBoolean('onBlend') ? ' blend={blend} onBlend={setBlend}' : ''
const library = instance.getBoolean('library') ? ' library={library}' : ''
const swatches = instance.getBoolean('show swatches') ? ' swatches={swatches}' : ''

export default {
  example: kind === 'swatches'
    ? figma.code`<PickerFill variant="swatches" color={color} swatches={swatches} onChange={setColor} label="Color" />`
    : figma.code`<PickerFill color={color.value} opacity={color.opacity} onChange={setColor}${kind}${kinds}${blend}${library}${swatches} />`,
  imports: ["import { PickerFill } from \"@kolkrabbi/kol-component\""],
  id: 'PickerFill',
}
