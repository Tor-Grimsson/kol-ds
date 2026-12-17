import { CodeBlock } from '@kolkrabbi/kol-component'

export const title = 'Terminal'
export const text = 'With `variant="terminal"` a terminal\'s escape codes draw its colors, and are never copied.'

const E = '\u001b'
const CODE = [
  `${E}[1m${E}[34m❯${E}[0m pnpm test`,
  `${E}[32m ✓${E}[0m Field ties its label ${E}[90m(4 ms)${E}[0m`,
  `${E}[32m ✓${E}[0m Input shows its error ${E}[90m(2 ms)${E}[0m`,
  `${E}[31m ✗${E}[0m Slider keeps its value`,
  '',
  `${E}[1mTests${E}[0m  ${E}[32m2 passed${E}[0m, ${E}[31m1 failed${E}[0m`,
].join('\n')

export default function CodeBlockTerminal() {
  return <div className="w-full max-w-lg [&>*]:m-0"><CodeBlock variant="terminal" filename="zsh" language="bash" code={CODE} /></div>
}
