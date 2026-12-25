// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=51-49078
// source=packages/component/src/organisms/ContentFilters.jsx
// component=ContentFilters
import figma from 'figma'
// variant float (float-everything W4 row 56, 2026-11-04): the capsule chips with counts in a capsule track
// float is a theme (a kol-color mode) since 2026-12-02, no longer a property
const variant = "default"
export default {
  example: variant === 'float'
    ? figma.code`<ContentFilters variant="float" title="Tasks" items={items} filterGroups={groups} renderItem={render} />`
    : figma.code`<ContentFilters title="${figma.selectedInstance.getString('title')}" items={items} filterGroups={groups} renderItem={render} />`,
  imports: ["import { ContentFilters } from \"@kolkrabbi/kol-component\""],
  id: 'ContentFilters',
}
