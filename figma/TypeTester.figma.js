// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=740-37441
// source=packages/component/src/molecules/TypeTester.jsx
// component=TypeTester
import figma from 'figma'

// the master has no properties: the text, the size ladder and the face are the caller's

export default {
  example: figma.code`<TypeTester fontFamily="…" text={text} styles={styles} initialSize={64} />`,
  imports: ["import { TypeTester } from \"@kolkrabbi/kol-component\""],
  id: 'TypeTester',
}
