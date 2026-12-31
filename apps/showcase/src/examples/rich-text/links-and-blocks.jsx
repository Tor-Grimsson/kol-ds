import { Link } from 'react-router-dom'
import { SpecList } from '@kolkrabbi/kol-component'
import { MarkdownBody } from '@kolkrabbi/kol-framework'

export const title = 'Page links, pictures by name and live blocks'
export const text = '`resolve` turns a name into an address, for a page or a picture. `linkComponent` is a router\'s Link for the links that stay in the app. `blocks` names the parts a `block` fence can draw, and each gets the lines of its fence as `source`. A name with no answer is drawn as marked text.'
export const height = 480

const PAGES = { figure: '/components/rich-text' }
const PICTURES = { 'opening-night.jpg': '/samples/photos/tt-03.jpg' }
const resolve = ({ name, heading, embed }) => (embed ? PICTURES[name] : PAGES[name] && `${PAGES[name]}${heading ? `#${heading}` : ''}`)

const Sizes = ({ source }) => <SpecList items={source.split('\n').map((line) => line.split(': ')).map(([label, value]) => ({ label, value }))} />

const SOURCE = `How a picture is drawn is on [[figure|the picture page]].

![[opening-night.jpg|Opening night, shot on film in the small room.]]

\`\`\`block sizes
Small: 30 by 40
Large: 50 by 70
\`\`\``

export default function Example() {
  return (
    <div className="max-h-104 w-full max-w-xs overflow-y-auto">
      <MarkdownBody variant="article" source={SOURCE} resolve={resolve} linkComponent={Link} blocks={{ sizes: Sizes }} />
    </div>
  )
}
