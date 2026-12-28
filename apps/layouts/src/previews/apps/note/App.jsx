import { useEffect, useState } from 'react'
import { Notes, NEW_NOTE } from '@kolkrabbi/kol-notes'
import { createFixtureClient } from 'media-fixture'
import { useNotesTool } from 'media-fixture/wiring'

const client = createFixtureClient()
const LIST = 'list'
const parse = () => {
  const h = decodeURIComponent(location.hash.slice(1))
  return h === LIST ? null : h || NEW_NOTE
}

export default function App() {
  const [open, setOpen] = useState(parse)
  useEffect(() => {
    const on = () => setOpen(parse())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  const onOpenChange = (slug) => { location.hash = slug === NEW_NOTE ? '' : slug ? encodeURIComponent(slug) : LIST; setOpen(slug) }
  const notes = useNotesTool({ client })

  return <Notes {...notes.props} open={open} onOpenChange={onOpenChange} />
}
