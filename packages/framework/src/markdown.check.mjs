import assert from 'node:assert/strict'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { markdownForms, remarkForms, unresolvedForms } from './markdownForms.js'

const read = (source) => markdownForms(source).map(({ at, raw, ...form }) => JSON.parse(JSON.stringify(form)))
const cases = {
  'a link': ['See [[bot]].', [{ type: 'link', name: 'bot' }]],
  'a link with a label': ['See [[bot|The bot]].', [{ type: 'link', name: 'bot', label: 'The bot' }]],
  'a link with a heading': ['[[bot#How it learns|Learning]]', [{ type: 'link', name: 'bot', heading: 'How it learns', label: 'Learning' }]],
  'an embed': ['![[board.png]]', [{ type: 'embed', name: 'board.png' }]],
  'an embed with a caption': ['![[board.png|The board]]', [{ type: 'embed', name: 'board.png', label: 'The board' }]],
  'a block': ['```block scoreboard\nrows: 3\n\n[[bot]]\n```\n\n[[bot]]', [{ type: 'block', name: 'scoreboard', source: 'rows: 3\n\n[[bot]]' }, { type: 'link', name: 'bot' }]],
  'a block in a list': ['- one\n\n  ```block scoreboard\n  a\n    b\n  ```', [{ type: 'block', name: 'scoreboard', source: 'a\n  b' }]],
  'a link in a table': ['| a |\n|---|\n| [[bot\\|The bot]] |', [{ type: 'link', name: 'bot', label: 'The bot' }]],
  'a link in a quote and a list': ['> one\n> [[a]]\n\n- [[b]]\n\n    [[c]]', [{ type: 'link', name: 'a' }, { type: 'link', name: 'b' }, { type: 'link', name: 'c' }]],
  'a fence is left alone': ['```md\n[[bot]] ![[board.png]]\n```\n\n~~~\n```block x\n[[bot]]\n~~~', []],
  'inline code is left alone': ['`[[bot]]` and `` ![[a.png]] ` ``', []],
  'indented code is left alone': ['Text\n\n    [[bot]]\n\nText', []],
  'an escaped form is left alone': ['\\[[bot]] and \\![[a.png]]', []],
  'other brackets are left alone': ['[a](b) [[]] [x] ![p](q.png)', []],
}

const drawnIn = (source, options) => {
  const out = []
  const collect = () => (tree) => {
    const walk = (n) => {
      if (n.data?.hProperties?.['data-block'] !== undefined) out.push({ type: 'block', name: n.data.hProperties['data-block'], source: n.value })
      if (n.type === 'unresolved') out.push({ type: 'unresolved', name: n.data.hProperties['data-unresolved'], text: n.children[0].value })
      else if (n.data?.hProperties?.['data-resolved'] !== undefined) out.push({ type: n.type, url: n.url, text: n.type === 'image' ? n.alt : n.children[0].value })
      n.children?.forEach(walk)
    }
    walk(tree)
  }
  Markdown({ children: source, remarkPlugins: [remarkGfm, [remarkForms, options], collect] })
  return out
}
const resolve = ({ name, heading, embed }) => (name === 'nope' ? null : `${embed ? '/files' : '/docs'}/${name}${heading ? `#${heading}` : ''}`)

for (const [what, [source, forms]] of Object.entries(cases)) {
  assert.deepEqual(read(source), forms, what)
  const expected = forms.map((f) => (f.type === 'block' ? f : { type: f.type === 'embed' ? 'image' : 'link', url: resolve({ ...f, embed: f.type === 'embed' }), text: f.label ?? (f.type === 'embed' ? '' : f.name) }))
  assert.deepEqual(drawnIn(source, { resolve, blocks: {} }), expected, `${what}, as drawn`)
  assert.deepEqual(drawnIn(source, {}), [], `${what}, with nothing handed in`)
}

const lost = '[[nope|A page]] [[bot]] ![[nope]]\n\n```block gone\n```\n\n```block scoreboard\n```'
assert.deepEqual(unresolvedForms(lost, { resolve, blocks: { scoreboard: true } }).map((f) => [f.type, f.name]), [['link', 'nope'], ['embed', 'nope'], ['block', 'gone']])
assert.deepEqual(drawnIn(lost, { resolve }).filter((f) => f.type === 'unresolved'), [{ type: 'unresolved', name: 'nope', text: '[[nope|A page]]' }, { type: 'unresolved', name: 'nope', text: '![[nope]]' }])

console.log(`markdown forms: ok, ${Object.keys(cases).length + 1} cases`)
