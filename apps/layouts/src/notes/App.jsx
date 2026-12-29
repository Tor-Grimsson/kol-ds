import { ModalProvider } from '@kolkrabbi/kol-component/molecules/Modal'
import { AppClassic } from '@kolkrabbi/kol-shell'
import { Notes, NEW_NOTE } from '@kolkrabbi/kol-notes'
import logomark from '@kolkrabbi/kol-identity/svg/kolkrabbi/kolkrabbi-logomark.svg?url'
import { createFixtureClient } from 'media-fixture'
import { useNotesTool } from 'media-fixture/wiring'
import { useSubPath } from '../subpath.js'

const client = createFixtureClient()

const ITEMS = [
  { icon: 'edit', path: '/', label: 'Write' },
  { icon: 'layers', path: '/notes', label: 'Notes' },
]

export default function NoteHub() {
  return <ModalProvider><App /></ModalProvider>
}

function App() {
  const [path, navigate] = useSubPath('/app/notes')
  const notes = useNotesTool({ client })

  const slug = path.match(/^\/notes\/(.+)$/)?.[1]
  const open = path === '/' ? NEW_NOTE : slug ? decodeURIComponent(slug) : null
  const onOpenChange = (s) => navigate(s === NEW_NOTE ? '/' : s ? `/notes/${encodeURIComponent(s)}` : '/notes')

  return (
    <AppClassic
      step="pages"
      app={{ name: 'Notes', logomark }}
      items={ITEMS}
      currentPath={path.startsWith('/notes') ? '/notes' : '/'}
      onNavigate={navigate}
    >
      <Notes {...notes.props} open={open} onOpenChange={onOpenChange} />
    </AppClassic>
  )
}
