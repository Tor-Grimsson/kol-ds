// url=https://www.figma.com/design/pkH8n7uJB7rIZltD92GtFk/kol-ds-ui--library?node-id=621-63878
// source=packages/component/src/organisms/FindBar.jsx
// component=FindBar
import figma from 'figma'

export default {
  example: figma.code`<FindBar query={query} onQueryChange={setQuery} replacement={replacement} onReplacementChange={setReplacement} count={count} onPrev={prev} onNext={next} onReplace={replace} onReplaceAll={replaceAll} matchCase={matchCase} onMatchCase={setMatchCase} onClose={close} />`,
  imports: ["import { FindBar } from \"@kolkrabbi/kol-component\""],
  id: 'FindBar',
}
