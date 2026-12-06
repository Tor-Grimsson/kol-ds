import { ModalProvider } from '@kolkrabbi/kol-component/molecules/Modal'
import { AppHub } from '@kolkrabbi/kol-shell'
import { Notes, NEW_NOTE } from '@kolkrabbi/kol-notes'
import logomark from '@kolkrabbi/kol-identity/svg/kolkrabbi/kolkrabbi-logomark.svg?url'
import { createFixtureClient } from 'media-fixture'
import { useNotesTool } from 'media-fixture/wiring'
import { useSubPath } from '../subpath.js'

/* NOTES ON THE HUB (apps review 2026-09-29) — Shell + Hub + kol-notes, the same tool apps/note shows
 * alone. It LOADS ON A BLANK NOTE: you open it and write, then decide what the note is.
 *
 *   Write   /          a blank note (NEW_NOTE) — the first Save names and files it
 *   Notes   /notes     the list · /notes/<slug> a note
 *
 * Reference for the pages and their conventions: kol-olina apps/brand (Notes · NoteEdit). No Home
 * (the mark goes to Write) and no Settings yet — both are AppHub opt-ins, and notes has none to give.
 * Routing: the hash's segments under /app/notes (in apps/layouts since 2026-12-05). */

const client = createFixtureClient()

const ITEMS = [
  { icon: 'edit', path: '/', label: 'Write' },
  { icon: 'layers', path: '/notes', label: 'Notes' },
]

/* the DS dialogs for New / Delete (note-hub's main.jsx) — without it they fall back to native */
export default function NoteHub() {
  return <ModalProvider><App /></ModalProvider>
}

function App() {
  const [path, navigate] = useSubPath('/app/notes')
  const notes = useNotesTool({ client })

  /* the path IS the open value: `/` a blank note, `/notes` the list, `/notes/<slug>` one note */
  const slug = path.match(/^\/notes\/(.+)$/)?.[1]
  const open = path === '/' ? NEW_NOTE : slug ? decodeURIComponent(slug) : null
  const onOpenChange = (s) => navigate(s === NEW_NOTE ? '/' : s ? `/notes/${encodeURIComponent(s)}` : '/notes')

  return (
    <AppHub
      app={{ name: 'Notes', logomark }}
      items={ITEMS}
      /* no Home, so `homePath` is never matched — the tool owns `/` */
      currentPath={path.startsWith('/notes') ? '/notes' : '/'}
      onNavigate={navigate}
    >
      <Notes {...notes.props} open={open} onOpenChange={onOpenChange} />
    </AppHub>
  )
}
