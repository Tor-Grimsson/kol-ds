import { useEffect } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { Menu } from '@kolkrabbi/kol-component'
import Writer from './Writer.jsx'
import { setWriterHost } from './host.js'
import { SHELVES, DOCS, findDoc, urlOf } from './shelf.js'
import { Frame } from './Chrome.jsx'
import FolioBrowser, { Head } from './Browser.jsx'
import { useNarrow, useShell } from './Shell.jsx'
import { mainMenus } from './ToolRow.jsx'

function Menus({ menus, fileRows, anchor, open, onClose }) {
  const shell = useShell()
  const narrow = useNarrow()
  useEffect(() => {
    shell.menus.current = mainMenus(menus)
    return () => { shell.menus.current = [] }
  })
  const [file] = mainMenus([['File', fileRows]])
  const rest = narrow ? [mainMenus(menus.slice(1)).map((m) => ({ label: m.label, submenu: m.groups }))] : []
  return <Menu aria-label="File" anchor={anchor} open={open} onClose={onClose} onSelect={(r) => r.run?.()} groups={[...file.groups, ...rest]} />
}

setWriterHost({
  router: { useLocation, useNavigate, useParams },
  library: { shelves: () => SHELVES, docs: () => DOCS, findDoc, urlOf },
  place: { label: 'Shelf', initial: 'self' },
  Frame,
  Head,
  Menus,
  buckets: true,
  print: '/print',
})

export default function WriterRoute() {
  if (!import.meta.env.DEV) return <ReadOnly />
  return <Writer />
}

function ReadOnly() {
  return (
    <FolioBrowser place="new" crumbs={['Library', 'New document']}>
      <p className="kol-ui-body px-8 pt-8 text-oq-64">Writing lives on the dev machine: this copy of the library is read-only.</p>
    </FolioBrowser>
  )
}
