import { Tree } from '@kolkrabbi/kol-component'

export const height = 384

const ITEMS = [
  { id: 'src', label: 'src', children: [
    { id: 'components', label: 'components', children: [
      { id: 'button', label: 'Button.jsx' },
      { id: 'tree', label: 'Tree.jsx' },
      { id: 'icons', label: 'icons', children: [
        { id: 'folder', label: 'folder-solid.svg' },
        { id: 'file', label: 'file.svg' },
      ] },
    ] },
    { id: 'main', label: 'main.jsx' },
  ] },
  { id: 'public', label: 'public', children: [{ id: 'favicon', label: 'favicon.svg' }] },
  { id: 'readme', label: 'README.md' },
  { id: 'package', label: 'package.json' },
]

export default function TreeBasic() {
  return <Tree items={ITEMS} defaultOpen={['src', 'components', 'icons']} className="w-72" />
}
