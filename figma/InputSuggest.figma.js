// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=739-25530
// source=packages/component/src/molecules/InputSuggest.jsx
// component=InputSuggest
import figma from 'figma'

// `open` is not read: state

export default {
  example: figma.code`<InputSuggest ariaLabel="City" placeholder="Find a city" value={text} onChange={setText} options={options} />`,
  imports: ["import { InputSuggest } from \"@kolkrabbi/kol-component\""],
  id: 'InputSuggest',
}
